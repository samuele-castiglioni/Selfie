import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import styles from './Header.module.css';
import MonkeyPic from './images/Macaca_nigra_self-portrait_large.jpg';
import useUserProfile from '../../Hooks/useUserProfile.ts';
import LogoutButton from '../../utils/logout.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Home/App/AuthContext.tsx';

const UsrHome: React.FC = () => {
  // TODO this for blocking user-dependant content
  const navigate = useNavigate();
  const { userData, loading, error } = useUserProfile();

  useEffect(() => {
    if (error) 
    {
      navigate('/login'); 
    }
  }, [error, navigate]); 

  if (loading) 
    return <div>Loading user profile...</div>;

// TODO add link to calendar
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

      <LogoutButton />

    </div>
  );
}

export default UsrHome;
