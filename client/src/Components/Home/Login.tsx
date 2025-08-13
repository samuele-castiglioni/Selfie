// components/Login.tsx

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import axios from 'axios'; 

// TODO this axios promise needs to be tested but it needs persistent storage of credentials
async function loginUser(credentials) {
  try {
    const response = await axios.post('http://localhost:9000/login', credentials);
    return response.data; // Axios automatically parses JSON response into response.data
  } catch (error) {
    // Handle login errors (e.g., display a message to the user)
    console.error('Login failed:', error);
    throw error; // Re-throw the error to be caught by handleSubmit
  }

}

export default function Login({ setToken }){
  const [username, setUserName] = useState();
  const [password, setPassword] = useState();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = await loginUser({
        username,
        password
      });
    setToken(token);
  } catch (error) {
    // Display an error message to the user
    alert('Login failed. Please check your credentials.');
    }
  }

  return(
    <div className="login-wrapper">
      <h1>Please Log In</h1>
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

      <Link to="/home">Go to User Home</Link>

    </div>
  )
}

Login.propTypes = {
  setToken: PropTypes.func.isRequired
};
