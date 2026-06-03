import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Logo />
      <div className="nav-links">
        <button onClick={() => navigate('/attendance')} className="nav-btn">
          Mark Attendance
        </button>
        <button onClick={() => navigate('/dashboard')} className="nav-btn">
          Dashboard
        </button>
        <button onClick={handleLogout} className="nav-btn logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;