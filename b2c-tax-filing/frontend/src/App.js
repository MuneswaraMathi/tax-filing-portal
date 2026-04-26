import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile';
import PersonalDetailsForm from './components/PersonalDetailsForm';
import PersonalDetailsView from './components/PersonalDetailsView';
import EmployeeDetailsForm from './components/EmployeeDetailsForm';
import EmployeeDetailsView from './components/EmployeeDetailsView';
import PaymentDetailsForm from './components/PaymentDetailsForm';
import PaymentDetailsView from './components/PaymentDetailsView';
import FilingStatusForm from './components/FilingStatusForm';
import FilingStatusView from './components/FilingStatusView';
import ClientDetailsView from './components/ClientDetailsView';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register onLogin={handleLogin} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/profile" element={<Profile user={user} onLogin={handleLogin} />} />
        <Route path="/personal-details" element={<PersonalDetailsView />} />
        <Route path="/personal-details/add" element={<PersonalDetailsForm />} />
        <Route path="/employee-details" element={<EmployeeDetailsView />} />
        <Route path="/employee-details/add" element={<EmployeeDetailsForm />} />
        <Route path="/payment-details" element={<PaymentDetailsView />} />
        <Route path="/payment-details/add" element={<PaymentDetailsForm />} />
        <Route path="/filing-status" element={<FilingStatusView />} />
        <Route path="/filing-status/add" element={<FilingStatusForm />} />
        <Route path="/filing-status/update" element={<FilingStatusForm />} />
        <Route path="/client-details" element={<ClientDetailsView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
