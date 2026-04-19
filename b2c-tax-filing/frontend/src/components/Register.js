import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';

const containerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#f0f4f8',
};

const cardStyle = {
  backgroundColor: '#fff',
  padding: '40px',
  borderRadius: '8px',
  boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
  width: '100%',
  maxWidth: '420px',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '24px',
  color: '#1a73e8',
  fontSize: '24px',
  fontWeight: '700',
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  marginBottom: '16px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  fontSize: '14px',
  boxSizing: 'border-box',
};

const btnStyle = {
  width: '100%',
  padding: '12px',
  backgroundColor: '#1a73e8',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: '4px',
};

const errorStyle = {
  color: '#d32f2f',
  backgroundColor: '#ffebee',
  padding: '10px',
  borderRadius: '4px',
  marginBottom: '16px',
  fontSize: '14px',
};

const linkStyle = {
  display: 'block',
  textAlign: 'center',
  marginTop: '16px',
  color: '#1a73e8',
  fontSize: '14px',
};

function Register({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    login: '',
    password: '',
    confirmPassword: '',
    mobileNumber: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await register(form);
      onLogin(res.data);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Create Account</h2>
        {error && <div style={errorStyle}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input
            style={inputStyle}
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            type="text"
            name="login"
            placeholder="Username"
            value={form.login}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
          <input
            style={inputStyle}
            type="tel"
            name="mobileNumber"
            placeholder="Mobile Number"
            value={form.mobileNumber}
            onChange={handleChange}
            required
          />
          <button style={btnStyle} type="submit">Register</button>
        </form>
        <Link to="/login" style={linkStyle}>Already have an account? Login</Link>
      </div>
    </div>
  );
}

export default Register;
