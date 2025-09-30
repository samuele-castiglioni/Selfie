import './App.css';
import React, { useEffect, useState } from 'react';
import Login from './Components/Home/Login.tsx';
import Calendar from './Calendar/CalendarApp.tsx';
import Notes from './Notes/NotesApp.tsx';
import { AuthProvider } from './Components/Home/App/AuthContext.tsx';
import PageNotFound from './Components/Home/PageNotFound.tsx';
import styles from './Components/Styles/LinkStyle.modules.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import MonkeyPic from './Components/Home/images/Macaca_nigra_self-portrait_large.jpg';
import TimeMachineApp from './Calendar/TimeMachineApp.tsx';
import { Outlet } from "react-router";
import useUserProfile from './Hooks/useUserProfile.ts';
import DefaultNavbar from './Components/Navbar/DefaultNavbar.tsx';
import LoggedInNavbar from './Components/Navbar/LoggedInNavbar.tsx';

function App() 
{
  const navigate = useNavigate();

  const GetNotificationsPermission = () => {
    const askPermission = () => {
      Notification.requestPermission().then((result) => {
        console.log(result);
      });
    }
    return <button onClick={askPermission}> notification </button>
  }

  // set correct Navbar
  const { userData, loading, error } = useUserProfile();

  if (error) 
  {
    console.log('default nav');
    // case: Navbar for non-authenticated users
    return (
      <div className="App">
        <DefaultNavbar />

          <Outlet />

        </div>
    )
  }

  if (loading) 
    return <div>Loading user profile...</div>;

  // case: Navbar for authenticated users
  return (
    <div className="App">
      <LoggedInNavbar />

      <Outlet />

    </div>
  );
}

export default App;
