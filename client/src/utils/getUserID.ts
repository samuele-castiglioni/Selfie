// this function decodes the user's object id in mongo directly from the token saved in the browser

import { jwtDecode } from 'jwt-decode';

// TODO delete
// how to use 

// THEN
//   window.getUserID().then(userId => {
//     console.log(userId);
//   });

// TRY AND CATCH
//  let userID;
//  try {
//    userID = await window.getUserID();
//    console.log('userID = ', userID);
//  } 
//  catch (error) {
//    console.error('Error getting user ID:', error);
//  }

export const getUserID = async () => {

  const token = localStorage.getItem('token');

  if (!token) {
    console.log('No token found. User is not authenticated.');
    return new Promise((resolve, reject) => {
      reject('No token found');
    });
  }

  let userID;
  try {
    const decodedToken = jwtDecode(token);
    userID = decodedToken.userId;
  } 
  catch (error) {
    console.error('Failed to decode JWT.');
    return new Promise((resolve, reject) => {
      reject(error);
    });
  }

  return userID;
}
