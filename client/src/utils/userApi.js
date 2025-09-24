// TODO delete this file
const fetchUserProfile = async () => {
  console.log('starting');
  const token = localStorage.getItem('token');
  console.log('token = ', token);

  console.log('after token');

  // If no token exists, the user isn't logged in
  if (!token) 
  {
    console.error('No token found. User is not authenticated.');
    return;
  }

  try {
    console.log('after try');

    // response got is wrong TODO delete
    const response = await window.APIHost.get('/userId', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
  });

    console.log('after await');
    console.log('in userApi ~ response = ', response);

  if (!response.ok) 
    throw new Error(`HTTP error! status: ${response.status}`);

    // Parse the JSON response
    const data = await response.json();
    console.log('User profile data:', data);
      // Do something with the user ID, e.g., display it on the page
    // TODO delete ??
    //document.getElementById('userIdDisplay').innerText = data.userId;

  } 
  catch (error) {
    console.error('Failed to fetch user profile:', error);
  }
};

// TODO delete
// this in app.js
// document.getElementById('getProfileBtn').addEventListener('click', fetchUserProfile);

// Call the function when a button is clicked or a page loads
// For example:
// document.getElementById('getProfileBtn').addEventListener('click', fetchUserProfile);
