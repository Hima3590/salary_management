import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
  padding: '0 32px',
  height: '64px',
  borderRadius: '0 0 16px 16px',
  boxShadow: '0 4px 16px rgba(21, 101, 192, 0.10)',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const brandAvatarStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  background: 'linear-gradient(135deg, #1976d2 60%, #64b5f6 100%)',
  borderRadius: '50%',
  boxShadow: '0 2px 8px rgba(33, 150, 243, 0.15)',
  fontSize: '28px',
  color: '#fff',
  userSelect: 'none',
};

const navLinksStyle = {
  display: 'flex',
  gap: '16px',
  alignItems: 'center',
};

const baseLinkStyle = {
  color: '#fff',
  textDecoration: 'none',
  fontSize: '1.08rem',
  fontWeight: 500,
  padding: '8px 18px',
  borderRadius: '8px',
  letterSpacing: '0.2px',
  transition: 'background 0.18s, color 0.18s',
  position: 'relative',
};

const hoverLinkStyle = {
  background: 'rgba(255,255,255,0.16)',
  color: '#e3f2fd',
};

const activeLinkStyle = {
  background: '#fff',
  color: '#1976d2',
  fontWeight: 700,
  boxShadow: '0 2px 8px rgba(33, 150, 243, 0.13)',
};

function Navbar({ loginSuccess }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const links = [
    { to: '/', label: 'Login', end: true },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/employees', label: 'Employees' },
    { to: '/salaries', label: 'Salaries' },
    { to: '/departments', label: 'Departments' },
  ];

  return (
    <nav style={navStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fff', fontWeight: 700, fontSize: '1.45rem' }}>
        <span
          role="img"
          aria-label={loginSuccess ? "lock open" : "group"}
          style={brandAvatarStyle}
        >
          {loginSuccess ? '🔓' : '👥'}
        </span>
      </div>
      <div style={navLinksStyle}>
        {links.map(({ to, label, end }, index) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            style={({ isActive }) => {
              let style = { ...baseLinkStyle };
              if (isActive) style = { ...style, ...activeLinkStyle };
              if (hoveredIndex === index) style = { ...style, ...hoverLinkStyle };
              return style;
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
