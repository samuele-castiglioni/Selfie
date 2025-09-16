import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const getToken = () => {
    const tokenString = sessionStorage.getItem('token');
    const userToken = JSON.parse(tokenString);
    return userToken?.token;
  };

  const [token, setTokenState] = useState(getToken());

  const saveToken = (userToken) => {
    console.log('in AuthProvider'); 
    sessionStorage.setItem('token', JSON.stringify(userToken));
    setTokenState(userToken.token);
  };

  // The value provided to consumers will be an object containing
  // the token and the function to update it.
  const contextValue = {
    token,
    setToken: saveToken, // Expose the saveToken function as setToken
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily consume the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
