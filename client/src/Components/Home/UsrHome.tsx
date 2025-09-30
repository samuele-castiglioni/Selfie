import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import useUserProfile from '../../Hooks/useUserProfile.ts';
import LogoutButton from '../../utils/logout.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Home/App/AuthContext.tsx';
import CalendarApp from '../../Calendar/CalendarApp.tsx';

const UsrHome: React.FC = () => {
  const navigate = useNavigate();
  // block if user not authenticated
  const { userData, loading, error } = useUserProfile();

  useEffect(() => {
    if (error) 
    {
      navigate('/login'); 
    }
  }, [error, navigate]); 

  console.log('error = ', error);

  if (loading) 
    return <div>Loading user profile...</div>;

  return (
    <div>

    <header role="banner">
      <h1>SELFIE</h1>
    </header>

      <CalendarApp small={true}/>

    </div>
  );
}

export default UsrHome;
