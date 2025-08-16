import './App.css';
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './Components/Home/Home.tsx';
import Login from './Components/Home/Login.tsx';
import Calendar from './Calendar/CalendarApp.tsx';
import Notes from './Notes/NotesApp.tsx';
import useToken from './Components/Home/App/useToken.tsx';
import PageNotFound from './Components/Home/PageNotFound.tsx';
import styles from './Components/Styles/LinkStyle.modules.css';
//import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
// import useToken from './Components/Home/App/useToken.tsx';
//import styles from './Components/Styles/LinkStyle.modules.css';
import MonkeyPic from './Components/Home/images/Macaca_nigra_self-portrait_large.jpg';
import TimeMachineApp from './Calendar/TimeMachineApp.tsx';

function App() {
  const GetNotificationsPermission = () => {
    const askPermission = () => {
      Notification.requestPermission().then((result) => {
        console.log(result);
      });
    }
    return <button onClick={askPermission}> notification </button>
  }
//  const { token, setToken } = useToken();

//  if (token) 
//  { /* <home_after_login /> */ }

  return (
    <div className="App">
      <header role="banner">
        <h1>Selfie</h1>
      </header>

      <img src={MonkeyPic} alt="monkey smiling to camera" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />

      <img src={MonkeyPic} alt="picture of a monkey" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />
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

      <TimeMachineApp/>
    </div>

    );
  }

  export default App;
