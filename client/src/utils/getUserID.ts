// this function decodes the user's object id in mongo directly from the token saved in the browser

import { jwtDecode } from 'jwt-decode';

export const getUserID = async () => {

  const token = localStorage.getItem('token');

  if (!token) {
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
    return new Promise((resolve, reject) => {
      reject(error);
    });
  }

  return userID;
}
