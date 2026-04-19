import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../api/auth';
import Navbar from './Navbar';

const pageStyle = {
  minHeight: '100vh',
  backgroundColor: '#f0f4f8',
};

const containerStyle = {
  maxWidth: '560px',
  margin: '60px auto',
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
  padding: '40px',
};

const titleStyle = {
  color: '#1a73e8',
  fontSize: '22px',
  fontWeight: '700',
  marginBottom: '24px',
};

const fieldRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '12px 0',
  borderBottom: '1px solid #eee',
  fontSize: '15px',
};

const labelStyle = {
  color: '#666',
  fontWeight: '600',
};

const valueStyle = {
  color: '#333',
};

function Profile({ user, onLogin }) {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(user);

  useEffect(() => {
    if (!profileData) {
      getProfile()
        .then((res) => {
          setProfileData(res.data);
          onLogin(res.data);
        })
        .catch(() => {
          navigate('/login');
        });
    }
  }, [profileData, navigate, onLogin]);

  if (!profileData) {
    return (
      <div style={pageStyle}>
        <Navbar isLoggedIn={true} />
        <div style={{ textAlign: 'center', marginTop: '80px', color: '#666' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>My Profile</h2>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Full Name</span>
          <span style={valueStyle}>{profileData.fullName}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Username</span>
          <span style={valueStyle}>{profileData.login}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Mobile Number</span>
          <span style={valueStyle}>{profileData.mobileNumber}</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
