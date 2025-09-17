import './App.css';
import React, { useEffect, useState } from 'react';
import Home from './Components/Home/Home.tsx';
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

function App() 
{
//  const navigate = useNavigate();

  const GetNotificationsPermission = () => {
    const askPermission = () => {
      Notification.requestPermission().then((result) => {
        console.log(result);
      });
    }
    return <button onClick={askPermission}> notification </button>
  }

  // TODO 
  // when accessing when already logged, automatically redirected to /home

  // if logged-in, move to usrHome
//    useEffect(() => {
//      if (token) 
//        console.log('in if');
//        console.log(token);
//        navigate('/usrHome'); 
//    }, [token, navigate]); 

  return (
    <AuthProvider>
      <div className="App">
        <header role="banner">
          <h1>Selfie</h1>
        </header>

        <img src={MonkeyPic} alt="monkey smiling to camera" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />

        <TimeMachineApp/>

        <GetNotificationsPermission/>
        <button
          onClick={() => {
            new Notification("HEY", {
              body : "BRUHH"
            })
        }}> NOTIFICATION </button>

        <nav>
          <Link to="/login" className="home-button">
            Go to login page
          </Link>
        </nav>

      </div>
    </AuthProvider>

    );
}

export default App;
