import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import styles from './Header.module.css';
import MonkeyPic from './images/Macaca_nigra_self-portrait_large.jpg';
import useUserProfile from '../../Hooks/useUserProfile.ts';

const UsrHome: React.FC = () => {
  // TODO this function for blocking user-dependant content
  const { userData, loading, error } = useUserProfile();

  if (loading) 
    return <div>Loading user profile...</div>;

  if (error) 
    return <div>Error: {error}</div>;

  return (
    <div>

    <header role="banner">
      <h1>Welcome</h1>
    </header>

      <nav>
        <Link to="/notes" className="home-button">
          Go to notes
        </Link>
      </nav>

    </div>
  );
}

export default UsrHome;
