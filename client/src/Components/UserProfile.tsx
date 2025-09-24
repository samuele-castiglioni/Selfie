// TODO need this?
// TODO component --> export function
import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const UserProfile = () => {

  useEffect(() => {
    const fetchUserProfile = async () => {
    const token = localStorage.getItem('token');

    if (!token) {
      console.error('No token found. User is not authenticated.');
      return;
    }

  // decode Token --> Object Id
    let userID;
    try {
      const decodedToken = jwtDecode(token);
      userID = decodedToken.userId;
    } 
    catch (error) {
      console.error('Failed to decode JWT:', error);
      return;
    }

    if (!userID)
    {
      console.error('User ID not found in token.');
      return;
    }

    try {
      console.log('userid', userID);
      const response = await window.APIHost.get('/api/users/${userID}', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('response at', response);

      if (response.status < 200 || response.status >= 300)
        throw new Error(`HTTP error! status: ${response.status}`);

      const userData = await response.data; 

      } 
      catch (error) {
        console.error('Failed to fetch user profile:', error);
      }
    };

    fetchUserProfile();
  }, []);


  // This component does not return any JSX/HTML, so nothing will be rendered to the DOM
  return null;
};

export default UserProfile;
