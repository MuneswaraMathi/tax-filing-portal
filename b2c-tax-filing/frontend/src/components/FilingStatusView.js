import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFilingStatus, getProfile } from '../api/auth';
import Navbar from './Navbar';

const ADMIN_EMAIL = 'mrao.mathi@gmail.com';

const STATUS_COLORS = {
  PENDING:     { bg: '#f5f5f5', color: '#555' },
  IN_PROGRESS: { bg: '#e8f0fe', color: '#1a73e8' },
  SUBMITTED:   { bg: '#fff3e0', color: '#e65100' },
  APPROVED:    { bg: '#e6f4ea', color: '#1e7e34' },
  REJECTED:    { bg: '#fce8e6', color: '#d93025' },
};

const pageStyle = { minHeight: '100vh', backgroundColor: '#f0f4f8' };

const containerStyle = {
  maxWidth: '760px',
  margin: '40px auto',
  padding: '32px',
  backgroundColor: '#fff',
  borderRadius: '10px',
  boxShadow: '0 2px 16px rgba(0,0,0,0.1)',
};

const titleStyle = {
  fontSize: '22px',
  fontWeight: '700',
  color: '#1a73e8',
  marginBottom: '24px',
  textAlign: 'center',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
};

const thStyle = {
  textAlign: 'left',
  padding: '10px 12px',
  backgroundColor: '#f0f4f8',
  fontWeight: '700',
  color: '#333',
  borderBottom: '2px solid #ddd',
};

const tdStyle = {
  padding: '10px 12px',
  borderBottom: '1px solid #eee',
  color: '#444',
  verticalAlign: 'middle',
};

const addBtnStyle = {
  padding: '10px 24px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontWeight: '600',
  fontSize: '14px',
  cursor: 'pointer',
  marginTop: '24px',
};

function FilingStatusView() {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    getProfile()
      .then((res) => {
        setIsAdmin(res.data?.login?.toLowerCase() === ADMIN_EMAIL);
        return getFilingStatus();
      })
      .then((res) => setRecords(res.data || []))
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login');
        else setError('Failed to load filing status records.');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  if (loading) {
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
        <div style={titleStyle}>Filing Status</div>

        {error && (
          <div style={{ color: '#d93025', textAlign: 'center', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        {records.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '32px 0' }}>
            No filing status records found.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Filing Year</th>
                  <th style={thStyle}>Email</th>
                  <th style={thStyle}>Mobile</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Filing Date</th>
                  <th style={thStyle}>Description</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => {
                  const badge = STATUS_COLORS[r.status] || { bg: '#eee', color: '#333' };
                  return (
                    <tr key={r.id}>
                      <td style={tdStyle}>{r.filingYear}</td>
                      <td style={tdStyle}>{r.email}</td>
                      <td style={tdStyle}>{r.mobileNumber}</td>
                      <td style={tdStyle}>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '12px',
                          backgroundColor: badge.bg,
                          color: badge.color,
                          fontWeight: '600',
                          fontSize: '12px',
                          whiteSpace: 'nowrap',
                        }}>
                          {r.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td style={tdStyle}>{r.filingDate || '—'}</td>
                      <td style={{ ...tdStyle, color: r.description ? '#444' : '#aaa', fontStyle: r.description ? 'normal' : 'italic' }}>
                        {r.description || '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {isAdmin && (
          <button style={addBtnStyle} onClick={() => navigate('/filing-status/add')}>
            + Add Filing Status
          </button>
        )}
      </div>
    </div>
  );
}

export default FilingStatusView;
