import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const useUserProfile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('No token found. User is not authenticated.');
        setLoading(false);
        return;
      }

  // decode Token --> Object Id
      let userID;
      try {
        const decodedToken = jwtDecode(token);
        userID = decodedToken.userId;
      } 
      catch (error) {
        setError('Failed to decode JWT.');
        setLoading(false);
        return;
      }

      if (!userID) {
        setError('User ID not found in token.');
        setLoading(false);
        return;
      }

      try {
        const response = await window.APIHost.get(`/api/users/${userID}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.status < 200 || response.status >= 300) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        setUserData(response.data);
      } 
      catch (error) {
        setError('Failed to fetch user profile.');
      } 
      finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  return { userData, loading, error };
};

export default useUserProfile;
