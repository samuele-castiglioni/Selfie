import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import styles from './Header.module.css';
import MonkeyPic from './images/Macaca_nigra_self-portrait_large.jpg';
import UserProfile from '../UserProfile.tsx';

const UsrHome: React.FC = () => {
  return (
    <div>

    <header role="banner">
      <h1>Welcome</h1>
    </header>

    <UserProfile/> 

      <nav>
        <Link to="/notes" className="home-button">
          Go to notes
        </Link>
      </nav>

    </div>
  );
}

export default UsrHome;
