import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <nav className="main-header">
      <div className="header-left">
        <span className="brand-logo">DNV Healthcare</span>
      </div>
      <div className="header-right">
        <div className="user-profile">
          <div className="user-avatar">KM</div>
          <span className="user-name">Katherine Martinez</span>
        </div>
      </div>
    </nav>
  );
};

export default Header;