import React from 'react';
import './Header.css';
import bannerImage from './banner.png';

function Header() {
  return (
    <header className="header-banner">
      <img src={bannerImage} alt="Banner" className="banner-img" />
    </header>
  );
}

export default Header;