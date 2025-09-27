import React, { createContext, useContext, useState } from 'react';
// TODO uncomment
//import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const getToken = () => {
    const tokenString = localStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken?.token;
  };

  const [token, setTokenState] = useState(getToken());

  const saveToken = (userToken) => {
    localStorage.setItem('token', JSON.stringify(userToken));
    setTokenState(userToken.token);
  };

  const contextValue = {
    token,
    setToken: saveToken, // Expose the saveToken function as setToken
  };

//  // TODO working here
//  // TODO add it to button
//  const logout = () => {
//    localStorage.removeItem('token');
//    
//    alert('You are being redirected to login page');
//    navigate('/login');
//};

//    <AuthContext.Provider value={ contextValue, logout }>
  return (
    <AuthContext.Provider value={ contextValue }>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to consume the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
