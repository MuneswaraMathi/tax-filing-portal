import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPersonalDetails } from '../api/auth';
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
  minWidth: '140px',
};

const valueStyle = {
  color: '#333',
  textAlign: 'right',
  wordBreak: 'break-word',
};

const editBtnStyle = {
  marginTop: '28px',
  width: '100%',
  padding: '11px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
};

const notFoundStyle = {
  textAlign: 'center',
  color: '#666',
  marginTop: '80px',
};

function PersonalDetailsView() {
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getPersonalDetails()
      .then((res) => setDetails(res.data))
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate('/login');
        } else {
          setNotFound(true);
        }
      });
  }, [navigate]);

  if (!details && !notFound) {
    return (
      <div style={pageStyle}>
        <Navbar isLoggedIn={true} />
        <div style={{ textAlign: 'center', marginTop: '80px', color: '#666' }}>Loading...</div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div style={pageStyle}>
        <Navbar isLoggedIn={true} />
        <div style={containerStyle}>
          <h2 style={titleStyle}>Personal Details</h2>
          <div style={notFoundStyle}>No personal details found.</div>
          <button style={editBtnStyle} onClick={() => navigate('/personal-details/add')}>
            Add Personal Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Personal Details</h2>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Full Name</span>
          <span style={valueStyle}>{details.fullName}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Address</span>
          <span style={valueStyle}>{details.address}</span>
        </div>
        {details.companyName && (
          <div style={fieldRowStyle}>
            <span style={labelStyle}>Company Name</span>
            <span style={valueStyle}>{details.companyName}</span>
          </div>
        )}
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Mobile Number</span>
          <span style={valueStyle}>{details.mobileNumber}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Email</span>
          <span style={valueStyle}>{details.email}</span>
        </div>
        <button style={editBtnStyle} onClick={() => navigate('/personal-details/add')}>
          Edit Personal Details
        </button>
      </div>
    </div>
  );
}

export default PersonalDetailsView;
