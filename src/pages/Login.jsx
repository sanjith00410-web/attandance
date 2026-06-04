import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, db } from '../firebase/config';
import { doc, setDoc } from 'firebase/firestore';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      const adminEmails = ['gharini909@gmail.com'];
      const role = adminEmails.includes(user.email) ? 'admin' : 'user';
      
      await setDoc(doc(db, 'users', user.email), {
        uid: user.uid,
        email: user.email,
        name: user.displayName,
        role: role,
        createdAt: new Date().toISOString()
      }, { merge: true });
      
      navigate(role === 'admin' ? '/dashboard' : '/attendance');
    } catch (err) {
      const message = err?.code ? `${err.code}: ${err.message}` : 'Failed to sign in. Please try again.';
      setError(message);
      console.error('Google sign-in error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="logo-section">
          {/* THIS LOGO REMAINS USING logo.png - NOT CHANGED */}
          <img 
            src="/logo.png" 
            alt="Company Logo" 
            className="login-logo"
            onError={(e) => {
              console.log('Login logo failed to load');
              e.target.style.display = 'none';
            }}
          />
          <h1>Attendance Tracker</h1>
          <p>Welcome to the Team</p>
        </div>
        
        <div className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <button 
            onClick={handleGoogleSignIn}
            className="google-login-btn"
            disabled={loading}
          >
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              alt="Google" 
            />
            {loading ? 'Signing in...' : 'Sign in with Google'}
          </button>
        </div>
        
        <div className="login-footer">
          <p>Secure authentication powered by Google</p>
        </div>
      </div>
    </div>
  );
};

export default Login;