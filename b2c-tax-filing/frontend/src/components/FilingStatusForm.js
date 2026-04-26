import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveFilingStatus, getFilingStatusByEmail } from '../api/auth';
import Navbar from './Navbar';
import useAdminGuard from '../hooks/useAdminGuard';

const TAX_YEARS = ['2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'];
const STATUS_OPTIONS = ['PENDING', 'IN_PROGRESS', 'SUBMITTED', 'APPROVED', 'REJECTED'];

const EMPTY_FORM = {
  email: '',
  mobileNumber: '',
  filingYear: TAX_YEARS[3],
  status: STATUS_OPTIONS[0],
  description: '',
  filingDate: '',
};

const pageStyle = { minHeight: '100vh', backgroundColor: '#f0f4f8' };

const containerStyle = {
  maxWidth: '480px',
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

const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '600',
  fontSize: '14px',
  color: '#333',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #ccc',
  borderRadius: '6px',
  fontSize: '14px',
  marginBottom: '4px',
  boxSizing: 'border-box',
};

const inputErrorStyle = {
  ...inputStyle,
  border: '1px solid #d93025',
};

const fieldStyle = { marginBottom: '16px' };

const errorStyle = {
  color: '#d93025',
  fontSize: '12px',
  marginTop: '2px',
  display: 'block',
};

const submitBtnStyle = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontSize: '15px',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '8px',
};

const outlineBtnStyle = {
  ...submitBtnStyle,
  backgroundColor: '#fff',
  color: '#1a73e8',
  border: '1px solid #1a73e8',
  marginTop: '12px',
};

const successStyle = {
  textAlign: 'center',
  padding: '10px',
  backgroundColor: '#e6f4ea',
  color: '#1e7e34',
  borderRadius: '6px',
  marginBottom: '16px',
  fontWeight: '600',
};

const apiErrorStyle = {
  textAlign: 'center',
  padding: '10px',
  backgroundColor: '#fce8e6',
  color: '#d93025',
  borderRadius: '6px',
  marginBottom: '16px',
  fontSize: '14px',
};

function FilingStatusForm() {
  useAdminGuard();
  const navigate = useNavigate();

  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  const [apiError, setApiError] = useState('');
  const [lookingUp, setLookingUp] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const clearMessages = () => { setSuccessMsg(''); setApiError(''); };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    clearMessages();
  };

  const handleEmailBlur = () => {
    const email = form.email.trim();
    if (!email || !/^[\w._%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(email)) return;
    setLookingUp(true);
    getFilingStatusByEmail(email)
      .then((res) => {
        const records = res.data;
        if (records && records.length > 0) {
          const latest = records[records.length - 1];
          setForm((prev) => ({
            ...prev,
            mobileNumber: latest.mobileNumber || '',
            filingYear: latest.filingYear || TAX_YEARS[3],
            status: latest.status || STATUS_OPTIONS[0],
            description: latest.description || '',
            filingDate: latest.filingDate || '',
          }));
        }
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login');
      })
      .finally(() => setLookingUp(false));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/^[\w._%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(form.email)) {
      errs.email = 'Invalid email address';
    }
    if (!form.mobileNumber.trim()) {
      errs.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10,15}$/.test(form.mobileNumber)) {
      errs.mobileNumber = 'Must be 10–15 digits';
    }
    if (!form.filingYear) errs.filingYear = 'Filing year is required';
    if (!form.status) errs.status = 'Status is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setSubmitting(true);
    try {
      await saveFilingStatus({
        email: form.email.trim(),
        mobileNumber: form.mobileNumber.trim(),
        filingYear: form.filingYear,
        status: form.status,
        description: form.description.trim(),
        filingDate: form.filingDate || null,
      });
      setSuccessMsg('Filing status saved successfully!');
    } catch (err) {
      if (err.response?.status === 401) navigate('/login');
      else setApiError(err.response?.data || 'Failed to save filing status. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({ ...EMPTY_FORM });
    setErrors({});
    clearMessages();
  };

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <div style={titleStyle}>Update Filing Status</div>

        {successMsg && <div style={successStyle}>{successMsg}</div>}
        {apiError && <div style={apiErrorStyle}>{apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>

          <div style={fieldStyle}>
            <label style={labelStyle}>Email *</label>
            <input
              style={errors.email ? inputErrorStyle : inputStyle}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleEmailBlur}
              placeholder="Enter client email"
            />
            {lookingUp && (
              <span style={{ fontSize: '12px', color: '#1a73e8' }}>
                Looking up existing records...
              </span>
            )}
            {errors.email && <span style={errorStyle}>{errors.email}</span>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Mobile Number *</label>
            <input
              style={errors.mobileNumber ? inputErrorStyle : inputStyle}
              type="tel"
              name="mobileNumber"
              value={form.mobileNumber}
              onChange={handleChange}
              placeholder="10–15 digit number"
            />
            {errors.mobileNumber && <span style={errorStyle}>{errors.mobileNumber}</span>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Filing Year *</label>
            <select
              style={errors.filingYear ? inputErrorStyle : inputStyle}
              name="filingYear"
              value={form.filingYear}
              onChange={handleChange}
            >
              {TAX_YEARS.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            {errors.filingYear && <span style={errorStyle}>{errors.filingYear}</span>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Status *</label>
            <select
              style={errors.status ? inputErrorStyle : inputStyle}
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s.replace('_', ' ')}</option>
              ))}
            </select>
            {errors.status && <span style={errorStyle}>{errors.status}</span>}
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Filing Date</label>
            <input
              style={inputStyle}
              type="date"
              name="filingDate"
              value={form.filingDate}
              onChange={handleChange}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Description</label>
            <textarea
              style={{ ...inputStyle, height: '90px', resize: 'vertical' }}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Optional notes about this filing status"
            />
          </div>

          <button type="submit" style={submitBtnStyle} disabled={submitting}>
            {submitting ? 'Saving...' : 'Save Filing Status'}
          </button>
        </form>

        <button style={outlineBtnStyle} type="button" onClick={handleReset}>
          Clear Form
        </button>

        <button
          style={{ ...outlineBtnStyle, marginTop: '8px' }}
          type="button"
          onClick={() => navigate('/filing-status')}
        >
          View All Filing Statuses
        </button>
      </div>
    </div>
  );
}

export default FilingStatusForm;
