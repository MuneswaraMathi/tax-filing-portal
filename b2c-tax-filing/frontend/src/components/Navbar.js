import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../api/auth';

const navbarStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#1a73e8',
  padding: '12px 24px',
  color: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
};

const titleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  letterSpacing: '0.5px',
};

const logoutBtnStyle = {
  backgroundColor: '#fff',
  color: '#1a73e8',
  border: 'none',
  padding: '8px 18px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '14px',
};

function Navbar({ isLoggedIn }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (_) {
      // ignore errors on logout
    }
    navigate('/login');
  };

  return (
    <nav style={navbarStyle}>
      <span style={titleStyle}>B2C Tax Filing Portal</span>
      {isLoggedIn && (
        <button style={logoutBtnStyle} onClick={handleLogout}>
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
