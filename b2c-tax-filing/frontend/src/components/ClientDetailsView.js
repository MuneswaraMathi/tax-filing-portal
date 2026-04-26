import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchClientByEmail } from '../api/auth';
import Navbar from './Navbar';
import useAdminGuard from '../hooks/useAdminGuard';

const pageStyle = {
  minHeight: '100vh',
  backgroundColor: '#f0f4f8',
};

const containerStyle = {
  maxWidth: '1000px',
  margin: '40px auto',
  padding: '0 16px 40px',
};

const titleStyle = {
  fontSize: '24px',
  fontWeight: '700',
  color: '#1a73e8',
  marginBottom: '28px',
  textAlign: 'center',
};

const cardStyle = {
  backgroundColor: '#fff',
  borderRadius: '10px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
  overflow: 'hidden',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: '14px',
};

const thStyle = {
  padding: '12px 16px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  fontWeight: '700',
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

const tdStyle = {
  padding: '14px 16px',
  borderBottom: '1px solid #eef0f4',
  color: '#333',
  verticalAlign: 'top',
};

const tdLabelStyle = {
  ...tdStyle,
  fontWeight: '600',
  color: '#555',
  backgroundColor: '#f8f9fc',
  width: '220px',
  whiteSpace: 'nowrap',
};

const emptyStyle = {
  color: '#aaa',
  fontStyle: 'italic',
};

const searchBarStyle = {
  display: 'flex',
  gap: '10px',
  marginBottom: '24px',
  alignItems: 'center',
};

const searchInputStyle = {
  flex: 1,
  padding: '10px 14px',
  fontSize: '14px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  outline: 'none',
  boxSizing: 'border-box',
};

const searchBtnStyle = {
  padding: '10px 22px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontWeight: '600',
  fontSize: '14px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const clearBtnStyle = {
  padding: '10px 16px',
  backgroundColor: '#fff',
  color: '#555',
  border: '1px solid #ccc',
  borderRadius: '6px',
  fontWeight: '600',
  fontSize: '14px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const fileLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  padding: '5px 12px',
  backgroundColor: '#e8f0fe',
  color: '#1a73e8',
  borderRadius: '16px',
  textDecoration: 'none',
  fontSize: '13px',
  fontWeight: '600',
  marginRight: '8px',
  marginBottom: '6px',
  border: '1px solid #c5d8fb',
};

const sectionHeaderStyle = {
  padding: '10px 16px',
  backgroundColor: '#e8f0fe',
  color: '#1a57b0',
  fontWeight: '700',
  fontSize: '13px',
  letterSpacing: '0.5px',
  textTransform: 'uppercase',
  borderBottom: '1px solid #d0e1fd',
};

const STATUS_COLORS = {
  PENDING:     { bg: '#f5f5f5', color: '#555' },
  IN_PROGRESS: { bg: '#e8f0fe', color: '#1a73e8' },
  SUBMITTED:   { bg: '#fff3e0', color: '#e65100' },
  APPROVED:    { bg: '#e6f4ea', color: '#1e7e34' },
  REJECTED:    { bg: '#fce8e6', color: '#d93025' },
};

function Row({ label, children }) {
  return (
    <tr>
      <td style={tdLabelStyle}>{label}</td>
      <td style={tdStyle}>{children}</td>
    </tr>
  );
}

function Empty({ text }) {
  return <span style={emptyStyle}>{text || '—'}</span>;
}

function ClientDetailsView() {
  useAdminGuard();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [searchEmail, setSearchEmail] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchEmail.trim()) return;
    setSearchError('');
    setData(null);
    setSearching(true);
    try {
      const res = await searchClientByEmail(searchEmail.trim());
      setData(res.data);
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
      else if (err.response?.status === 404)
        setSearchError(`No client found with email: ${searchEmail.trim()}`);
      else setSearchError('Search failed. Please try again.');
    } finally {
      setSearching(false);
    }
  };

  const handleClear = () => {
    setSearchEmail('');
    setSearchError('');
    setData(null);
  };

  const { personalDetails: pd, employeeDetails: ed, paymentDetails: pay, filingStatuses } = data || {};

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <div style={titleStyle}>Client Details</div>

        {/* Email search bar */}
        <form onSubmit={handleSearch} style={searchBarStyle}>
          <input
            type="email"
            style={searchInputStyle}
            placeholder="Enter client email address to search..."
            value={searchEmail}
            onChange={(e) => { setSearchEmail(e.target.value); setSearchError(''); }}
          />
          <button type="submit" style={searchBtnStyle} disabled={searching}>
            {searching ? 'Searching...' : '🔍 Search'}
          </button>
          {(searchEmail || data) && (
            <button type="button" style={clearBtnStyle} onClick={handleClear}>
              ✕ Clear
            </button>
          )}
        </form>

        {searchError && (
          <div style={{ color: '#d93025', fontSize: '14px', marginBottom: '16px' }}>{searchError}</div>
        )}

        {searching && (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 0' }}>Searching...</div>
        )}

        {!searching && !data && !searchError && (
          <div style={{ textAlign: 'center', color: '#aaa', padding: '60px 0', fontSize: '15px' }}>
            Enter an email address above to look up a client.
          </div>
        )}

        {!searching && data && (
        <div style={cardStyle}>
          <table style={tableStyle}>
            <thead>
              <tr>
                <th style={thStyle}>Field</th>
                <th style={thStyle}>Details</th>
              </tr>
            </thead>
            <tbody>

              {/* ── Personal Details ── */}
              <tr><td colSpan={2} style={sectionHeaderStyle}>👤 Personal Details</td></tr>
              <Row label="Full Name">
                {pd?.fullName || <Empty />}
              </Row>
              <Row label="Company Name">
                {ed?.companyName || <Empty />}
              </Row>
              <Row label="Mobile Number">
                {pd?.mobileNumber || <Empty />}
              </Row>
              <Row label="Email">
                {pd?.email || <Empty />}
              </Row>

              {/* ── Tax Filing Details ── */}
              <tr><td colSpan={2} style={sectionHeaderStyle}>🧑‍💼 Tax Filing Details</td></tr>
              <Row label="Tax Filing Year">
                {ed?.taxFilingYear || <Empty />}
              </Row>
              <Row label="Uploaded Files">
                {ed?.documents && ed.documents.length > 0 ? (
                  <div>
                    {ed.documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={`http://localhost:8080/api/employee-details/documents/${doc.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={fileLinkStyle}
                        download
                      >
                        📄 {doc.fileName}
                      </a>
                    ))}
                  </div>
                ) : (
                  <Empty text="No documents uploaded." />
                )}
              </Row>

              {/* ── Payment Details ── */}
              <tr><td colSpan={2} style={sectionHeaderStyle}>💳 Payment Details</td></tr>
              <Row label="Payment Date">
                {pay?.paymentDate || <Empty />}
              </Row>
              <Row label="Payment Receipt">
                {pay?.receiptFileName ? (
                  <a
                    href="http://localhost:8080/api/payment-details/receipt"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={fileLinkStyle}
                    download
                  >
                    🧾 {pay.receiptFileName}
                  </a>
                ) : (
                  <Empty text="No receipt uploaded." />
                )}
              </Row>

              {/* ── Filing Status ── */}
              <tr><td colSpan={2} style={sectionHeaderStyle}>📋 Filing Status</td></tr>
              {filingStatuses && filingStatuses.length > 0 ? (
                filingStatuses.map((fs) => {
                  const badge = STATUS_COLORS[fs.status] || { bg: '#eee', color: '#333' };
                  return (
                    <React.Fragment key={fs.id}>
                      <Row label="Filing Year">{fs.filingYear || <Empty />}</Row>
                      <Row label="Status">
                        <span style={{
                          padding: '3px 10px',
                          borderRadius: '12px',
                          backgroundColor: badge.bg,
                          color: badge.color,
                          fontWeight: '600',
                          fontSize: '12px',
                        }}>
                          {fs.status.replace('_', ' ')}
                        </span>
                      </Row>
                      <Row label="Date">{fs.filingDate || <Empty />}</Row>
                      <Row label="Description">
                        {fs.description
                          ? <span style={{ color: '#666' }}>{fs.description}</span>
                          : <Empty />}
                      </Row>
                    </React.Fragment>
                  );
                })
              ) : (
                <Row label="—"><Empty text="No filing status records." /></Row>
              )}

            </tbody>
          </table>
        </div>
        )}
      </div>
    </div>
  );
}

export default ClientDetailsView;
