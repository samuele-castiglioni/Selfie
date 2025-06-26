import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './Components/Home/Home.tsx';
import Login from './Components/Home/Login.tsx';
import Calendar from './Calendar/CalendarApp.tsx';
import Notes from './Notes/NotesApp.tsx';
import useToken from './Components/Home/App/useToken.tsx';
import PageNotFound from './Components/Home/PageNotFound.tsx';
import MonkeyPic from './Components/Home/images/Macaca_nigra_self-portrait_large.jpg';

function App() {
  //  login code
//  const { token, setToken } = useToken();

//  if (!token) 
//    return <Login setToken={setToken} />

  return (
    <div className="App">

      <header role="banner">
        <h1>Selfie</h1>
      </header>

          <nav>
            <Link to="/calendar">Go to calendar</Link>
              <br />
            <Link to="/notes">Go to notes</Link>
          </nav>

      <img src={MonkeyPic} alt="picture of a monkey" style={{ position: 'absolute', top: 0, left: 0, width: '20%', height: 'auto' }} />

    </div>

  );
}

export default App;
