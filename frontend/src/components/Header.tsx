import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>Django React App</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            홈
          </Link>
          <Link to="/about" className="nav-link">
            소개
          </Link>
          <Link to="/album" className="nav-link">
            앨범
          </Link>
          <Link to="/posts" className="nav-link">
            게시글
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
