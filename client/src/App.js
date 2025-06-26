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

function App() {
  const { token, setToken } = useToken();

  if (!token) 
    return <Login setToken={setToken} />

  return (
    <div className="App">

       <Router basename="/">

          <nav>
            <Link to="/calendar">Go to calendar</Link>
              <br />
            <Link to="/notes">Go to notes</Link>
          </nav>

         <Routes>
            <Route path="/" element={<Home/>}/>
              <Route path="calendar" element={<Calendar/>}/>
              <Route path="notes" element={<Notes/>}/>
              <Route path="*" element={<PageNotFound/>}/>
         </Routes>

       </Router>

    </div>

  );
}

export default App;
