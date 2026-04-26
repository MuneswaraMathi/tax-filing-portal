import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { savePaymentDetails, getPaymentDetails } from '../api/auth';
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
const fieldStyle = { marginBottom: '18px' };
const labelStyle = { display: 'block', marginBottom: '6px', fontWeight: '600', color: '#444', fontSize: '14px' };

const inputStyle = {
  width: '100%', padding: '10px 12px', border: '1px solid #ccc',
  borderRadius: '4px', fontSize: '14px', boxSizing: 'border-box',
};

const inputErrorStyle = { ...inputStyle, border: '1px solid #d32f2f' };
const errorTextStyle = { color: '#d32f2f', fontSize: '12px', marginTop: '4px' };

const submitBtnStyle = {
  width: '100%', padding: '11px', backgroundColor: '#1a73e8', color: '#fff',
  border: 'none', borderRadius: '4px', fontSize: '15px', fontWeight: '600',
  cursor: 'pointer', marginTop: '8px',
};

const successStyle = {
  backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '12px',
  borderRadius: '4px', marginBottom: '16px', fontSize: '14px',
};

const serverErrorStyle = {
  backgroundColor: '#fdecea', color: '#d32f2f', padding: '12px',
  borderRadius: '4px', marginBottom: '16px', fontSize: '14px',
};

const fileUploadBoxStyle = {
  border: '2px dashed #1a73e8', borderRadius: '6px', padding: '20px',
  textAlign: 'center', cursor: 'pointer', backgroundColor: '#f8fbff',
};

const fileTagStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  backgroundColor: '#e8f0fe', color: '#1a73e8', borderRadius: '16px',
  padding: '4px 12px', fontSize: '13px', marginTop: '8px',
};

const removeTagBtnStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  color: '#d32f2f', fontWeight: '700', fontSize: '14px', lineHeight: 1, padding: 0,
};

function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required';
  if (!form.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required';
  } else if (!/^[0-9]{10,15}$/.test(form.mobileNumber.trim())) {
    errors.mobileNumber = 'Mobile number must be 10–15 digits';
  }
  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!form.paymentDate) errors.paymentDate = 'Payment date is required';
  return errors;
}

function PaymentDetailsForm() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({ fullName: '', mobileNumber: '', email: '', paymentDate: '' });
  const [receiptFile, setReceiptFile] = useState(null);
  const [existingReceiptName, setExistingReceiptName] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    getPaymentDetails()
      .then((res) => {
        const d = res.data;
        setForm({
          fullName: d.fullName || '',
          mobileNumber: d.mobileNumber || '',
          email: d.email || '',
          paymentDate: d.paymentDate || '',
        });
        setExistingReceiptName(d.receiptFileName || '');
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login');
        // 404 = no data yet
      })
      .finally(() => setFetching(false));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setReceiptFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setReceiptFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    const formData = new FormData();
    formData.append('fullName', form.fullName);
    formData.append('mobileNumber', form.mobileNumber);
    formData.append('email', form.email);
    formData.append('paymentDate', form.paymentDate);
    if (receiptFile) formData.append('receipt', receiptFile);

    try {
      await savePaymentDetails(formData);
      setSuccess(true);
      setTimeout(() => navigate('/payment-details'), 1500);
    } catch (err) {
      setServerError(err.response?.data?.error || 'Failed to save payment details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Payment Details</h2>
        {fetching ? (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 0' }}>Loading...</div>
        ) : (
          <>
            {success && <div style={successStyle}>Payment details saved successfully!</div>}
            {serverError && <div style={serverErrorStyle}>{serverError}</div>}
            <form onSubmit={handleSubmit} noValidate>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="fullName">
                  Full Name <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <input id="fullName" name="fullName" type="text"
                  style={errors.fullName ? inputErrorStyle : inputStyle}
                  value={form.fullName} onChange={handleChange}
                  placeholder="Enter full name" />
                {errors.fullName && <div style={errorTextStyle}>{errors.fullName}</div>}
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="mobileNumber">
                  Mobile Number <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <input id="mobileNumber" name="mobileNumber" type="tel"
                  style={errors.mobileNumber ? inputErrorStyle : inputStyle}
                  value={form.mobileNumber} onChange={handleChange}
                  placeholder="Enter mobile number" />
                {errors.mobileNumber && <div style={errorTextStyle}>{errors.mobileNumber}</div>}
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="email">
                  Email Address <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <input id="email" name="email" type="email"
                  style={errors.email ? inputErrorStyle : inputStyle}
                  value={form.email} onChange={handleChange}
                  placeholder="Enter email address" />
                {errors.email && <div style={errorTextStyle}>{errors.email}</div>}
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="paymentDate">
                  Payment Date <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <input id="paymentDate" name="paymentDate" type="date"
                  style={errors.paymentDate ? inputErrorStyle : inputStyle}
                  value={form.paymentDate} onChange={handleChange} />
                {errors.paymentDate && <div style={errorTextStyle}>{errors.paymentDate}</div>}
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle}>
                  Payment Receipt <span style={{ color: '#999', fontWeight: 400 }}>(PDF, JPG, PNG)</span>
                </label>
                <div
                  style={fileUploadBoxStyle}
                  onClick={() => fileInputRef.current.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>🧾</div>
                  <div style={{ color: '#1a73e8', fontWeight: '600', fontSize: '14px' }}>
                    Click to browse or drag &amp; drop
                  </div>
                  <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
                    Supports PDF, JPG, PNG · Max 20 MB
                  </div>
                  <input ref={fileInputRef} type="file" style={{ display: 'none' }}
                    accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
                </div>

                {/* New file selected */}
                {receiptFile && (
                  <div style={fileTagStyle}>
                    📄 {receiptFile.name}
                    <button type="button" style={removeTagBtnStyle}
                      onClick={() => setReceiptFile(null)} aria-label="Remove receipt">
                      ×
                    </button>
                  </div>
                )}

                {/* Existing receipt (no new file chosen) */}
                {!receiptFile && existingReceiptName && (
                  <div style={{ marginTop: '8px', fontSize: '13px', color: '#555' }}>
                    Previously uploaded: &nbsp;
                    <span style={{ ...fileTagStyle, backgroundColor: '#e8f5e9', color: '#2e7d32' }}>
                      📄 {existingReceiptName}
                    </span>
                  </div>
                )}
              </div>

              <button type="submit" style={submitBtnStyle} disabled={loading}>
                {loading ? 'Saving...' : 'Save Payment Details'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentDetailsForm;
