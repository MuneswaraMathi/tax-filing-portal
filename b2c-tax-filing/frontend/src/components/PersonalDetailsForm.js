import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { savePersonalDetails, getPersonalDetails } from '../api/auth';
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

const fieldStyle = {
  marginBottom: '18px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '600',
  color: '#444',
  fontSize: '14px',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '14px',
  boxSizing: 'border-box',
};

const inputErrorStyle = {
  ...inputStyle,
  border: '1px solid #d32f2f',
};

const errorTextStyle = {
  color: '#d32f2f',
  fontSize: '12px',
  marginTop: '4px',
};

const submitBtnStyle = {
  width: '100%',
  padding: '11px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '8px',
};

const successStyle = {
  backgroundColor: '#e8f5e9',
  color: '#2e7d32',
  padding: '12px',
  borderRadius: '4px',
  marginBottom: '16px',
  fontSize: '14px',
};

const serverErrorStyle = {
  backgroundColor: '#fdecea',
  color: '#d32f2f',
  padding: '12px',
  borderRadius: '4px',
  marginBottom: '16px',
  fontSize: '14px',
};

function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }
  if (!form.address.trim()) {
    errors.address = 'Address is required';
  }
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
  return errors;
}

function PersonalDetailsForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    address: '',
    mobileNumber: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    getPersonalDetails()
      .then((res) => {
        const d = res.data;
        setForm({
          fullName: d.fullName || '',
          address: d.address || '',
          mobileNumber: d.mobileNumber || '',
          email: d.email || '',
        });
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate('/login');
        }
        // 404 = no details yet, leave form empty
      })
      .finally(() => setFetching(false));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      await savePersonalDetails(form);
      setSuccess(true);
      setTimeout(() => navigate('/personal-details'), 1500);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to save personal details';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Personal Details</h2>
        {fetching ? (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 0' }}>Loading...</div>
        ) : (
          <>
            {success && <div style={successStyle}>Personal details saved successfully!</div>}
            {serverError && <div style={serverErrorStyle}>{serverError}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="fullName">Full Name <span style={{ color: '#d32f2f' }}>*</span></label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              style={errors.fullName ? inputErrorStyle : inputStyle}
              value={form.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            {errors.fullName && <div style={errorTextStyle}>{errors.fullName}</div>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="address">Address <span style={{ color: '#d32f2f' }}>*</span></label>
            <textarea
              id="address"
              name="address"
              rows={3}
              style={{ ...(errors.address ? inputErrorStyle : inputStyle), resize: 'vertical' }}
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your address"
            />
            {errors.address && <div style={errorTextStyle}>{errors.address}</div>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="mobileNumber">Mobile Number <span style={{ color: '#d32f2f' }}>*</span></label>
            <input
              id="mobileNumber"
              name="mobileNumber"
              type="tel"
              style={errors.mobileNumber ? inputErrorStyle : inputStyle}
              value={form.mobileNumber}
              onChange={handleChange}
              placeholder="Enter your mobile number"
            />
            {errors.mobileNumber && <div style={errorTextStyle}>{errors.mobileNumber}</div>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle} htmlFor="email">Email Address <span style={{ color: '#d32f2f' }}>*</span></label>
            <input
              id="email"
              name="email"
              type="email"
              style={errors.email ? inputErrorStyle : inputStyle}
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
            />
            {errors.email && <div style={errorTextStyle}>{errors.email}</div>}
          </div>

          <button type="submit" style={submitBtnStyle} disabled={loading}>
            {loading ? 'Saving...' : 'Save Personal Details'}
          </button>
        </form>
          </>
        )}
      </div>
    </div>
  );
}

export default PersonalDetailsForm;
