import React from 'react';
import { LogOut, TrendingUp } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          {/* Logo and Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="header-logo">
              <TrendingUp className="h-4 w-4" />
            </div>
            <span className="header-title">Marketing Dashboard</span>
          </div>
          {/* User Info and Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
             
            </div>
            <button
              onClick={handleLogout}
              className="header-logout"
              title="Logout"
              style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
