import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './App/AuthContext.tsx';
import useUserProfile from '../../Hooks/useUserProfile.ts';

async function updateUser(credentials) 
{
  // get userID
  let userID;
  try {
    console.log('in try');
    userID = await window.getUserID();
    console.log('userid in window =', userID);
  } 
  catch (error) {
    console.error('Error getting user ID:', error);
  }

  const response = await window.APIHost.put(`/api/users/${userID}`, credentials);

  // error cases
  if ( response.status < 200 || response.status >= 300) {
    console.log('HTTP error status:', response.status);
    
    if (response.data && response.data.error) 
    {
      throw new Error(response.data.error);
    } 
    else if (response.data && response.data.message && response.data.message.toLowerCase().includes('error')) 
    {
      throw new Error(response.data.message);
    } 
    else 
    {
      throw new Error(`Request failed with status: ${response.status}`);
    }
  }

  // success
  if (response.data && response.data.message) {
    console.log('Success:', response.data.message);
  }
  return response.data;
}

export default function Update()
{
  const navigate = useNavigate();
  const { setToken, token } = useAuth();

  const [regName, setRegName] = useState('');
  const [regSurname, setRegSurname] = useState('');
  const [regEmail, setEmail] = useState(''); 
  const [regCellphone, setCellphone] = useState(''); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = await updateUser({
        name: regName,
        surname: regSurname,
        email: regEmail,
        cellphone: regCellphone,
      });

      setToken(token); 
      alert('Update successful!');
    } 
    catch (error) {
      if (error.response && error.response.data && error.response.data.message) 
        alert(`Update failed: ${error.response.data.message}`);
      else if (error.request) 
        alert('Update failed. Server did not respond.');
      else 
        alert('Update failed. An unexpected error occurred.');
    }
  }

  // block if user not authenticated
  const { userData, loading, error } = useUserProfile();

  useEffect(() => {
    if (error) 
    {
      navigate('/login'); 
    }
  }, [error, navigate]); 

  if (loading) 
    return <div>Loading user profile...</div>;

  // TODO is login-wrapper defined????
  return (
    <div className="login-wrapper">

      <h1>Update User info</h1>
      <form onSubmit={handleSubmit}>
        <label>
          <p>Name</p>
          <input 
            type="text" 
            value={regName}
            onChange={e => setRegName(e.target.value)}
          />
        </label>

        <label>
          <p>Surname</p>
          <input 
            type="text" 
            value={regSurname}
            onChange={e => setRegSurname(e.target.value)}
          />
        </label>

        <label>
          <p>Email</p>
          <input 
            type="text" 
            value={regEmail}
            onChange={e => setEmail(e.target.value)}
          />
        </label>

        <label>
          <p>Cellphone</p>
          <input 
            type="text" 
            value={regCellphone}
            onChange={e => setCellphone(e.target.value)}
          />
        </label>

        <div>
          <button type="submit">Submit</button>
        </div>
      </form>

      <Link to="/home">go to User page</Link>

    </div>
  )
};
