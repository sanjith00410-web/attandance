import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';
import Navbar from '../components/Layout/Navbar';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const { currentUser, userRole } = useAuth();
  const [attendanceData, setAttendanceData] = useState([]);
  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    absentDays: 0,
    percentage: 0
  });
  const [loading, setLoading] = useState(true);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    fetchAttendanceData();
    if (userRole === 'admin') {
      fetchAllUsersAttendance();
    }
  }, [currentUser, userRole]);

  const fetchAttendanceData = async () => {
    if (!currentUser) return;
    
    try {
      const q = query(
        collection(db, 'attendance'),
        where('email', '==', currentUser.email)
      );
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push(doc.data());
      });
      
      setAttendanceData(data);
      
      const present = data.filter(record => record.status === 'present').length;
      const total = data.length;
      const absent = total - present;
      const percentage = total > 0 ? (present / total) * 100 : 0;
      
      setStats({
        totalDays: total,
        presentDays: present,
        absentDays: absent,
        percentage: percentage.toFixed(2)
      });
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllUsersAttendance = async () => {
    try {
      const q = query(collection(db, 'attendance'));
      const querySnapshot = await getDocs(q);
      const usersMap = new Map();
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (!usersMap.has(data.email)) {
          usersMap.set(data.email, {
            email: data.email,
            name: data.name,
            present: 0,
            total: 0
          });
        }
        const user = usersMap.get(data.email);
        user.total++;
        if (data.status === 'present') user.present++;
        usersMap.set(data.email, user);
      });
      
      const usersArray = Array.from(usersMap.values()).map(user => ({
        ...user,
        percentage: ((user.present / user.total) * 100).toFixed(2)
      }));
      
      setAllUsers(usersArray);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const getChartData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyData = months.map(month => ({ month, present: 0, absent: 0 }));
    
    attendanceData.forEach(record => {
      const month = new Date(record.date).getMonth();
      if (record.status === 'present') {
        monthlyData[month].present++;
      } else {
        monthlyData[month].absent++;
      }
    });
    
    return monthlyData;
  };

  const pieData = [
    { name: 'Present', value: stats.presentDays, color: '#5F7C0D' },
    { name: 'Absent', value: stats.absentDays, color: '#CD9E6D' }
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Attendance Dashboard</h1>
          <p>Welcome back, {currentUser?.displayName}</p>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-info">
              <h3>Total Days</h3>
              <p className="stat-number">{stats.totalDays}</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <h3>Present</h3>
              <p className="stat-number present">{stats.presentDays}</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <h3>Absent</h3>
              <p className="stat-number absent">{stats.absentDays}</p>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-info">
              <h3>Percentage</h3>
              <p className="stat-number percentage">{stats.percentage}%</p>
            </div>
          </div>
        </div>
        
        {userRole === 'admin' && allUsers.length > 0 && (
          <div className="users-table-container">
            <h2>Team Attendance Summary</h2>
            <div className="table-responsive">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Employee Name</th>
                    <th>Email</th>
                    <th>Present Days</th>
                    <th>Total Days</th>
                    <th>Attendance %</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((user, index) => (
                    <tr key={index}>
                      <td>{user.name || user.email.split('@')[0]}</td>
                      <td>{user.email}</td>
                      <td>{user.present}</td>
                      <td>{user.total}</td>
                      <td>
                        <div className="percentage-bar">
                          <div 
                            className="percentage-fill" 
                            style={{ width: `${user.percentage}%` }}
                          ></div>
                          <span>{user.percentage}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;