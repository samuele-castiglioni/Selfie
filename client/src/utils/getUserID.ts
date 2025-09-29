// this function decodes the user's object id in mongo directly from the token saved in the browser

import { jwtDecode } from 'jwt-decode';

// TODO delete
// how to use 
//   window.getUserID().then(userId => {
//      console.log(userId);
//  });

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
