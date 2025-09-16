import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import registration from './Registration.tsx'; 
import { useAuth } from './App/AuthContext.tsx';

// TODO user immediately moved to usrHome after login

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
  const { setToken, token } = useAuth();

  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = await loginUser({
        username,
        password
      // username and password correct
      });
      console.log('username = ', username);
      console.log('password = ', password);
      console.log('token = ', token);

      // token not set, catch block executed next
      // this setToken is not the one imported!! how to solve?
      setToken(token); 
      console.log('after setToken');
    } 
    catch (error) {
      //      TODO delete console.log and reinstate alert
      console.log('setToken failed, entered catch');
//      alert('Login failed. Please check your credentials.');
    }
  }

  // TODO implement logout

  return (
      <div className="login-wrapper">

        <h1>Log In</h1>
        <form onSubmit={handleSubmit}>
          <label>
            <p>Username</p>
            <input type="text" onChange={e => setUserName(e.target.value)}/>
          </label>
          <label>
            <p>Password</p>
            <input type="password" onChange={e => setPassword(e.target.value)}/>
          </label>
          <div>
            <button type="submit">Submit</button>
          </div>
        </form>

        {/* TODO testing, remove after implementation is over */}
        <Link to="/home">Go to User Home</Link>

        <br />
        <br />

        <Link to="/registration">Create new account</Link>

      </div>
  )
}

Login.propTypes = {
  setToken: PropTypes.func.isRequired
};
