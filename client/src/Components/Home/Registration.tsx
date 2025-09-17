import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './App/AuthContext.tsx';

// TODO mv to usrHome and set token

async function registerUser(credentials) 
{
  // IMPORTANT!! /api before any backend connection
  const response = await window.APIHost.post('/api/registration', credentials);
    if (response.data && response.data.message) 
    {
      if (response.data.message === 'Username already taken.' ||
        response.data.message === 'Username and password are required.') 
      {
        throw new Error(response.data.message);
      }
    }

  console.log('response data = ', response.data);
  return response.data;
}

export default function Registration()
{
  const navigate = useNavigate();
  const { setToken, token } = useAuth();

  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (regPassword !== confirmPassword) 
    {
      alert("Passwords do not match. Please try again.");
      return; 
    }

    try {
      // FIXME
      // token is message: user registered successfully
      const token = await registerUser({
        username: regUsername,
        password: regPassword
      });
      console.log('token = ', token);
      setToken(token); 
      alert('Registration successful! You are being transferred to your home page.');
      navigate('/home');
    } 
    catch (error) {
      if (error.response && error.response.data && error.response.data.message) 
      {
        if (error.response.data.message === 'Username already taken.') 
          alert('Registration failed. Username may already exist.');
        else if (error.response.data.message === 'Username and password are required.') 
          alert('Registration failed. Username and password are required.');
        else
          alert(`Registration failed: ${error.response.data.message}`);
      } 
      else if (error.request) 
        alert('Registration failed. Server did not respond.');
      else 
        alert('Registration failed. An unexpected error occurred.');
    }
  }

  // TODO add MUI
    // include ...
    // div -> Box
    // telegram -> guide
  return (
    <div className="login-wrapper">

      <h1>Registration</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <p>Username</p>
          <input 
            type="text" 
            value={regUsername}
            onChange={e => setRegUsername(e.target.value)}
          />
        </label>
        <label>
          <p>Password</p>
          <input 
            type="password" 
            value={regPassword}
            onChange={e => setRegPassword(e.target.value)}/>
        </label>
        <label>
          <p>Confirm Password</p>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)} 
            />
        </label>
        <div>
          <button type="submit">Submit</button>
        </div>
      </form>

      <Link to="/home">Go to User Home</Link>

      <br />
      <br />

      <Link to="/registration">go to login</Link>

    </div>
  )
};

Registration.propTypes = {
  setToken: PropTypes.func.isRequired
};
