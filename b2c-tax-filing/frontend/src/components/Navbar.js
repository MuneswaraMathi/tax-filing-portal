import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout, getProfile } from '../api/auth';

const ADMIN_EMAIL = 'mrao.mathi@gmail.com';

const navbarStyle = {
  backgroundColor: '#1a73e8',
  color: '#fff',
  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
};

const topRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 24px',
};

const titleStyle = {
  fontSize: '20px',
  fontWeight: '700',
  letterSpacing: '0.5px',
  cursor: 'pointer',
};

const logoutBtnStyle = {
  backgroundColor: '#fff',
  color: '#1a73e8',
  border: 'none',
  padding: '8px 18px',
  borderRadius: '4px',
  cursor: 'pointer',
  fontWeight: '600',
  fontSize: '14px',
};

const tabsRowStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '4px',
  padding: '0 16px 8px',
  flexWrap: 'wrap',
};

const dropdownWrapperStyle = {
  position: 'relative',
};

const parentTabStyle = (isActive) => ({
  color: isActive ? '#1a73e8' : '#fff',
  backgroundColor: isActive ? '#fff' : 'rgba(255,255,255,0.15)',
  border: 'none',
  padding: '7px 14px',
  borderRadius: '4px',
  fontSize: '13px',
  fontWeight: '700',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
});

const dropdownMenuStyle = {
  position: 'absolute',
  top: 'calc(100% + 4px)',
  left: '0',
  backgroundColor: '#fff',
  borderRadius: '6px',
  boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
  minWidth: '190px',
  zIndex: 1000,
  overflow: 'hidden',
};

const dropdownItemStyle = (isActive) => ({
  display: 'block',
  width: '100%',
  padding: '10px 16px',
  backgroundColor: isActive ? '#e8f0fe' : '#fff',
  color: isActive ? '#1a73e8' : '#333',
  fontWeight: isActive ? '700' : '500',
  fontSize: '13px',
  border: 'none',
  textAlign: 'left',
  cursor: 'pointer',
  boxSizing: 'border-box',
  borderBottom: '1px solid #f0f0f0',
});

const ALL_NAV_GROUPS = [
  {
    label: 'Personal Details',
    items: [
      { label: 'Save Details', path: '/personal-details/add' },
      { label: 'View Details', path: '/personal-details' },
    ],
  },
  {
    label: 'Employment Details',
    items: [
      { label: 'Save Details', path: '/employee-details/add' },
      { label: 'View Details', path: '/employee-details' },
    ],
  },
  {
    label: 'Payment Details',
    items: [
      { label: 'Save Details', path: '/payment-details/add' },
      { label: 'View Details', path: '/payment-details' },
    ],
  },
  {
    label: 'Client Details',
    adminOnly: true,
    items: [
      { label: 'View Details', path: '/client-details' },
    ],
  },
  {
    label: 'Filing Status',
    items: [
      { label: 'Save Details', path: '/filing-status/add', adminOnly: true },
      { label: 'View Details', path: '/filing-status' },
    ],
  },
  
];

function Navbar({ isLoggedIn }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [openGroup, setOpenGroup] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) return;
    getProfile()
      .then((res) => {
        setIsAdmin(res.data?.login?.toLowerCase() === ADMIN_EMAIL);
      })
      .catch(() => {});
  }, [isLoggedIn]);

  const navGroups = ALL_NAV_GROUPS
    .filter((group) => !group.adminOnly || isAdmin)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.adminOnly || isAdmin),
    }))
    .filter((group) => group.items.length > 0);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (_) {}
    navigate('/login');
  };

  const handleTabClick = (groupLabel) => {
    setOpenGroup(openGroup === groupLabel ? null : groupLabel);
  };

  const handleItemClick = (path) => {
    setOpenGroup(null);
    navigate(path);
  };

  const isGroupActive = (group) =>
    group.items.some((item) => item.path === location.pathname);

  return (
    <nav style={navbarStyle} onMouseLeave={() => setOpenGroup(null)}>
      <div style={topRowStyle}>
        <span style={titleStyle} onClick={() => navigate('/profile')}>
          B2C Tax Filing Portal
        </span>
        {isLoggedIn && (
          <button style={logoutBtnStyle} onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>

      {isLoggedIn && (
        <div style={tabsRowStyle}>
          {navGroups.map((group) => (
            <div key={group.label} style={dropdownWrapperStyle}>
              <button
                style={parentTabStyle(isGroupActive(group))}
                onClick={() => handleTabClick(group.label)}
              >
                {group.label}
                <span style={{ fontSize: '10px' }}>▾</span>
              </button>

              {openGroup === group.label && (
                <div style={dropdownMenuStyle}>
                  {group.items.map((item) => (
                    <button
                      key={item.path}
                      style={dropdownItemStyle(location.pathname === item.path)}
                      onClick={() => handleItemClick(item.path)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
