import './App.css';
//import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
// import useToken from './Components/Home/App/useToken.tsx';
//import styles from './Components/Styles/LinkStyle.modules.css';
import MonkeyPic from './Components/Home/images/Macaca_nigra_self-portrait_large.jpg';
import TimeMachineApp from './Calendar/TimeMachineApp.tsx';

function App() {
//  const { token, setToken } = useToken();

//  if (token) 
//  { /* <home_after_login /> */ }

  return (
    <div className="App">
      <header role="banner">
        <h1>Selfie</h1>
      </header>

      <img src={MonkeyPic} alt="monkey smiling to camera" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />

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
