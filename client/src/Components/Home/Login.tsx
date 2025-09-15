import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import registration from './Registration.tsx'; 

// TODO user immediately moved to usrHome after login

async function loginUser(credentials) 
{
  console.log('in loginUser');

  const response = await window.APIHost.post('/api/login', credentials)
    .then((response) => {
      console.log('resp in loginUser' + response.data);
      return response.data;
    })
    .catch((error) => {
      console.error('Login failed:', error);
      throw error; // this will be caught by handleSubmit
    });
}

export default function Login({ setToken })
{
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    console.log('setToken = ' + setToken);
    console.log('response.data = ' + response.data);
    try 
    {
      const token = await loginUser({
        username,
        password
      });
      console.log('token.us and pass= ' + token.username + token.password);
      setToken(token); // is this function declared in the code?
      // token not set, catch block executed next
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
