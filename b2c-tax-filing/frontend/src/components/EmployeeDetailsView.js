import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployeeDetails } from '../api/auth';
import Navbar from './Navbar';

const pageStyle = { minHeight: '100vh', backgroundColor: '#f0f4f8' };

const containerStyle = {
  maxWidth: '600px',
  margin: '60px auto',
  backgroundColor: '#fff',
  borderRadius: '8px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
  padding: '40px',
};

const titleStyle = { color: '#1a73e8', fontSize: '22px', fontWeight: '700', marginBottom: '24px' };

const fieldRowStyle = {
  display: 'flex', justifyContent: 'space-between',
  padding: '12px 0', borderBottom: '1px solid #eee', fontSize: '15px',
};

const labelStyle = { color: '#666', fontWeight: '600', minWidth: '160px' };

const valueStyle = { color: '#333', textAlign: 'right', wordBreak: 'break-word' };

const editBtnStyle = {
  marginTop: '28px', width: '100%', padding: '11px',
  backgroundColor: '#1a73e8', color: '#fff', border: 'none',
  borderRadius: '4px', fontSize: '15px', fontWeight: '600', cursor: 'pointer',
};

const docLinkStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  backgroundColor: '#e8f0fe', color: '#1a73e8', borderRadius: '16px',
  padding: '5px 12px', fontSize: '13px', margin: '4px',
  textDecoration: 'none', fontWeight: '500',
};

function EmployeeDetailsView() {
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getEmployeeDetails()
      .then((res) => setDetails(res.data))
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login');
        else setNotFound(true);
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
          <h2 style={titleStyle}>Employee Details</h2>
          <div style={{ textAlign: 'center', color: '#666', marginTop: '24px' }}>
            No employee details found.
          </div>
          <button style={editBtnStyle} onClick={() => navigate('/employee-details/add')}>
            Add Employee Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Employee Details</h2>

        <div style={fieldRowStyle}>
          <span style={labelStyle}>Company Name</span>
          <span style={valueStyle}>{details.companyName}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Tax Filing Year</span>
          <span style={valueStyle}>{details.taxFilingYear}</span>
        </div>

        {details.documents && details.documents.length > 0 && (
          <div style={{ padding: '12px 0', borderBottom: '1px solid #eee' }}>
            <div style={{ ...labelStyle, marginBottom: '10px' }}>Documents</div>
            <div>
              {details.documents.map((doc) => (
                <a
                  key={doc.id}
                  href={`http://localhost:8080/api/employee-details/documents/${doc.id}`}
                  style={docLinkStyle}
                  target="_blank"
                  rel="noreferrer"
                >
                  📄 {doc.fileName}
                </a>
              ))}
            </div>
          </div>
        )}

        <button style={editBtnStyle} onClick={() => navigate('/employee-details/add')}>
          Edit Employee Details
        </button>
      </div>
    </div>
  );
}

export default EmployeeDetailsView;
