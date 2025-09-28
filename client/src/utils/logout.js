import React from 'react';
import { useAuth } from '../../src/Components/Home/App/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { removeToken } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    alert('You are being redirected to the home page');
    navigate('/');

    // this removes the token from the browser
    removeToken(); 
  }

  return (
    <div>
      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default LogoutButton;
