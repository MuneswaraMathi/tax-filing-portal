import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPaymentDetails } from '../api/auth';
import Navbar from './Navbar';

const pageStyle = { minHeight: '100vh', backgroundColor: '#f0f4f8' };

const containerStyle = {
  maxWidth: '560px',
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

const labelStyle = { color: '#666', fontWeight: '600', minWidth: '150px' };
const valueStyle = { color: '#333', textAlign: 'right', wordBreak: 'break-word' };

const editBtnStyle = {
  marginTop: '28px', width: '100%', padding: '11px',
  backgroundColor: '#1a73e8', color: '#fff', border: 'none',
  borderRadius: '4px', fontSize: '15px', fontWeight: '600', cursor: 'pointer',
};

const receiptLinkStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  backgroundColor: '#e8f0fe', color: '#1a73e8', borderRadius: '16px',
  padding: '5px 12px', fontSize: '13px', textDecoration: 'none', fontWeight: '500',
};

function PaymentDetailsView() {
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getPaymentDetails()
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
          <h2 style={titleStyle}>Payment Details</h2>
          <div style={{ textAlign: 'center', color: '#666', marginTop: '24px' }}>
            No payment details found.
          </div>
          <button style={editBtnStyle} onClick={() => navigate('/payment-details/add')}>
            Add Payment Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Payment Details</h2>

        <div style={fieldRowStyle}>
          <span style={labelStyle}>Full Name</span>
          <span style={valueStyle}>{details.fullName}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Mobile Number</span>
          <span style={valueStyle}>{details.mobileNumber}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Email</span>
          <span style={valueStyle}>{details.email}</span>
        </div>
        <div style={fieldRowStyle}>
          <span style={labelStyle}>Payment Date</span>
          <span style={valueStyle}>{details.paymentDate}</span>
        </div>

        {details.receiptFileName && (
          <div style={{ ...fieldRowStyle, alignItems: 'center' }}>
            <span style={labelStyle}>Receipt</span>
            <a
              href="http://localhost:8080/api/payment-details/receipt"
              style={receiptLinkStyle}
              target="_blank"
              rel="noreferrer"
            >
              🧾 {details.receiptFileName}
            </a>
          </div>
        )}

        <button style={editBtnStyle} onClick={() => navigate('/payment-details/add')}>
          Edit Payment Details
        </button>
      </div>
    </div>
  );
}

export default PaymentDetailsView;
