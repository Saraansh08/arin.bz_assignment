import React from 'react';
import { LayoutDashboard, BarChart2, Users, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="h-5 w-5" /> },
  { name: 'Campaigns', path: '/campaigns', icon: <BarChart2 className="h-5 w-5" /> },
  { name: 'Users', path: '/users', icon: <Users className="h-5 w-5" /> },
  { name: 'Settings', path: '/settings', icon: <Settings className="h-5 w-5" /> },
];

const Navigation = () => {
  return (
    <nav className="sidebar">
      <div className="sidebar-branding" style={{padding: '0 0 24px 0', display: 'flex', justifyContent: 'center'}}>
        <span style={{fontWeight: 'bold', fontSize: '1.2rem', color: '#2563eb', letterSpacing: '1px'}}>MyApp</span>
      </div>
      <div className="sidebar-content">
        <ul className="sidebar-list">
          {navLinks.map(link => (
            <li key={link.name} style={{marginBottom: 12}}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? ' sidebar-link-active' : ''}`
                }
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 20px',
                  borderRadius: 8,
                  fontWeight: 500,
                  color: isActive ? '#2563eb' : '#374151',
                  background: isActive ? '#e0e7ff' : 'none',
                  textDecoration: 'none',
                  boxShadow: isActive ? '0 2px 8px rgba(37,99,235,0.04)' : 'none',
                  transition: 'background 0.2s, color 0.2s',
                })}
              >
                <span style={{display: 'flex', alignItems: 'center'}}>{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
