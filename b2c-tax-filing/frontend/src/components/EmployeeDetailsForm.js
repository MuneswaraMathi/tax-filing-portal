import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEmployeeDetails, getEmployeeDetails } from '../api/auth';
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

const fieldStyle = { marginBottom: '18px' };

const labelStyle = {
  display: 'block', marginBottom: '6px', fontWeight: '600', color: '#444', fontSize: '14px',
};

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
  transition: 'background 0.2s',
};

const fileTagStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  backgroundColor: '#e8f0fe', color: '#1a73e8', borderRadius: '16px',
  padding: '4px 12px', fontSize: '13px', margin: '4px',
};

const removeTagBtnStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  color: '#d32f2f', fontWeight: '700', fontSize: '14px', lineHeight: 1, padding: 0,
};

const TAX_YEARS = ['2020-21', '2021-22', '2022-23', '2023-24', '2024-25', '2025-26'];

function validate(form) {
  const errors = {};
  if (!form.companyName.trim()) errors.companyName = 'Company name is required';
  if (!form.taxFilingYear) errors.taxFilingYear = 'Tax filing year is required';
  return errors;
}

function EmployeeDetailsForm() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    companyName: '', taxFilingYear: '',
  });
  const [newFiles, setNewFiles] = useState([]);
  const [existingDocs, setExistingDocs] = useState([]);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    getEmployeeDetails()
      .then((res) => {
        const d = res.data;
        setForm({
          companyName: d.companyName || '',
          taxFilingYear: d.taxFilingYear || '',
        });
        setExistingDocs(d.documents || []);
      })
      .catch((err) => {
        if (err.response?.status === 401) navigate('/login');
        // 404 = no data yet, leave empty
      })
      .finally(() => setFetching(false));
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError('');
  };

  const addFiles = (fileList) => {
    const added = Array.from(fileList);
    setNewFiles((prev) => {
      const names = new Set(prev.map((f) => f.name));
      return [...prev, ...added.filter((f) => !names.has(f.name))];
    });
  };

  const handleFileChange = (e) => { addFiles(e.target.files); e.target.value = ''; };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const removeNewFile = (name) => setNewFiles((prev) => prev.filter((f) => f.name !== name));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }

    setLoading(true);
    const formData = new FormData();
    formData.append('companyName', form.companyName);
    formData.append('taxFilingYear', form.taxFilingYear);
    newFiles.forEach((file) => formData.append('documents', file));

    try {
      await saveEmployeeDetails(formData);
      setSuccess(true);
      setTimeout(() => navigate('/employee-details'), 1500);
    } catch (err) {
      setServerError(err.response?.data?.error || 'Failed to save employee details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <Navbar isLoggedIn={true} />
      <div style={containerStyle}>
        <h2 style={titleStyle}>Employee Details</h2>
        {fetching ? (
          <div style={{ textAlign: 'center', color: '#666', padding: '40px 0' }}>Loading...</div>
        ) : (
          <>
            {success && <div style={successStyle}>Employee details saved successfully!</div>}
            {serverError && <div style={serverErrorStyle}>{serverError}</div>}
            <form onSubmit={handleSubmit} noValidate>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="companyName">
                  Company Name <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <input id="companyName" name="companyName" type="text"
                  style={errors.companyName ? inputErrorStyle : inputStyle}
                  value={form.companyName} onChange={handleChange}
                  placeholder="Enter company name" />
                {errors.companyName && <div style={errorTextStyle}>{errors.companyName}</div>}
              </div>

              <div style={fieldStyle}>
                <label style={labelStyle} htmlFor="taxFilingYear">
                  Tax Filing Year <span style={{ color: '#d32f2f' }}>*</span>
                </label>
                <select id="taxFilingYear" name="taxFilingYear"
                  style={errors.taxFilingYear ? inputErrorStyle : inputStyle}
                  value={form.taxFilingYear} onChange={handleChange}>
                  <option value="">Select tax filing year</option>
                  {TAX_YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
                {errors.taxFilingYear && <div style={errorTextStyle}>{errors.taxFilingYear}</div>}
              </div>

              {/* Document Upload */}
              <div style={fieldStyle}>
                <label style={labelStyle}>
                  Upload Documents <span style={{ color: '#999', fontWeight: 400 }}>(Form 16, etc.)</span>
                </label>
                <div
                  style={{ ...fileUploadBoxStyle, backgroundColor: dragOver ? '#e8f0fe' : '#f8fbff' }}
                  onClick={() => fileInputRef.current.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>📎</div>
                  <div style={{ color: '#1a73e8', fontWeight: '600', fontSize: '14px' }}>
                    Click to browse or drag &amp; drop files
                  </div>
                  <div style={{ color: '#888', fontSize: '12px', marginTop: '4px' }}>
                    PDF, JPG, PNG supported · Max 20 MB per file
                  </div>
                  <input ref={fileInputRef} type="file" multiple style={{ display: 'none' }}
                    accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} />
                </div>

                {/* Existing uploaded docs */}
                {existingDocs.length > 0 && (
                  <div style={{ marginTop: '10px' }}>
                    <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
                      Previously uploaded:
                    </div>
                    {existingDocs.map((doc) => (
                      <span key={doc.id} style={{ ...fileTagStyle, backgroundColor: '#e8f5e9', color: '#2e7d32' }}>
                        📄 {doc.fileName}
                      </span>
                    ))}
                  </div>
                )}

                {/* Newly selected files */}
                {newFiles.length > 0 && (
                  <div style={{ marginTop: '10px' }}>
                    <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>
                      New files to upload:
                    </div>
                    {newFiles.map((file) => (
                      <span key={file.name} style={fileTagStyle}>
                        📄 {file.name}
                        <button type="button" style={removeTagBtnStyle}
                          onClick={() => removeNewFile(file.name)} aria-label={`Remove ${file.name}`}>
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" style={submitBtnStyle} disabled={loading}>
                {loading ? 'Saving...' : 'Save Employee Details'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default EmployeeDetailsForm;
