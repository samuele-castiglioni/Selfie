import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import registration from './Registration.tsx'; 
import { useAuth } from './App/AuthContext.tsx';

async function loginUser(credentials) 
{
  try {
    const response = await window.APIHost.post('/api/login', credentials);
    return response.data;
  } 
  catch (error) {
    console.error('Login failed:', error);
    throw error; // Re-throw the error to be caught by handleSubmit
  }
}

export default function Login()
{
  const navigate = useNavigate();
  const { setToken, token } = useAuth();

  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = await loginUser({
        username,
        password
      });
      setToken(token); 
      navigate('/home');
      // reload the navbar
      window.location.reload()
    } 
    catch (error) {
      alert('Login failed. Please check your credentials.');
    }
  }

  return (
      <div className="login-wrapper">

        <h1>Log In</h1>
        <form onSubmit={handleSubmit}>
          <label>
            <p>Username</p>
            <input 
              type="text" 
              onChange={e => setUserName(e.target.value)}/>
          </label>
          <label>
            <p>Password</p>
            <input 
              type="password" 
              onChange={e => setPassword(e.target.value)}
            />
          </label>
          <div>
            <button type="submit">Submit</button>
          </div>
        </form>

        <br />
        <br />

        <Link to="/registration">Create new account</Link>

      </div>
  )
}

Login.propTypes = {
  setToken: PropTypes.func.isRequired
};
