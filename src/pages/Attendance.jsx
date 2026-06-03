import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import Navbar from '../components/Layout/Navbar';
import './Attendance.css';

const Attendance = () => {
  const { currentUser } = useAuth();
  const [status, setStatus] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [marked, setMarked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkTodayAttendance = async () => {
      if (!currentUser) return;
      
      const attendanceRef = doc(db, 'attendance', `${currentUser.email}_${date}`);
      const docSnap = await getDoc(attendanceRef);
      
      if (docSnap.exists()) {
        setMarked(true);
        setStatus(docSnap.data().status);
      } else {
        setMarked(false);
        setStatus('');
      }
    };

    checkTodayAttendance();
  }, [currentUser, date]);

  const markAttendance = async (attendanceStatus) => {
    if (!currentUser || marked) return;
    
    setLoading(true);
    try {
      const attendanceRef = doc(db, 'attendance', `${currentUser.email}_${date}`);
      await setDoc(attendanceRef, {
        email: currentUser.email,
        name: currentUser.displayName,
        date: date,
        status: attendanceStatus,
        timestamp: new Date().toISOString()
      });
      
      setStatus(attendanceStatus);
      setMarked(true);
      alert(`Attendance marked as ${attendanceStatus.toUpperCase()}!`);
    } catch (error) {
      console.error('Error marking attendance:', error);
      alert('Failed to mark attendance. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="attendance-page">
      <Navbar />
      <div className="attendance-container">
        <div className="attendance-card">
          <div className="attendance-header">
            <h1>Mark Your Attendance</h1>
            <p>Select your status for {new Date(date).toDateString()}</p>
          </div>
          
          <div className="date-picker">
            <label>Select Date</label>
            <input 
              type="date" 
              value={date} 
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
          
          {!marked ? (
            <div className="attendance-options">
              <button 
                className="present-btn"
                onClick={() => markAttendance('present')}
                disabled={loading}
              >
                Mark Present
              </button>
              <button 
                className="absent-btn"
                onClick={() => markAttendance('absent')}
                disabled={loading}
              >
                 Mark Absent
              </button>
            </div>
          ) : (
            <div className="attendance-marked">
              <div className={`status-badge ${status}`}>
                {status === 'present' ? 'Present Today' : ' Absent Today'}
              </div>
              <p className="info-text">You have already marked attendance for this day.</p>
            </div>
          )}
          
          {loading && <div className="loading-spinner">Processing...!!</div>}
        </div>
      </div>
    </div>
  );
};

export default Attendance;