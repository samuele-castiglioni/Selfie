import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import axios from 'axios'; 
import registration from './Registration.tsx'; 

// TODO no axios

// TODO should add the register form?

// TODO this axios promise needs to be tested but it needs persistent storage of credentials
async function loginUser(credentials) 
{

  // copy the Registration.tsx
  const response = window.APIHost.post('/login', credentials)
    .then((response) => {return response.data})
    .catch((error) => console.error('Registration failed:', error));
    // this removed, what now?
    // throw error; // this will be caught by handleSubmit
}

export default function Login({ setToken })
{
  const [username, setUserName] = useState();
  const [password, setPassword] = useState();

  const handleSubmit = async e => {
    e.preventDefault();
    try 
    {
      const token = await loginUser({
        username,
        password
      });
    setToken(token);
    } 
    catch (error) 
    {
    alert('Login failed. Please check your credentials.');
    }
  }

  return(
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

      <Link to="/registration">Create a new account</Link>

    </div>
  )
}

Login.propTypes = {
  setToken: PropTypes.func.isRequired
};
