import React, { useState } from 'react';
import './Navbar.css';

const Logo = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="logo-container">
      {!imgError ? (
        <img 
          src="/navbar-logo.png" 
          alt="Company Logo" 
          className="logo-img"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="logo-fallback">
          <span>AT</span>
        </div>
      )}
      <span className="logo-text">Attendance Tracker</span>
    </div>
  );
};

export default Logo;