// controllers/loginController.js

const User = require('../models/User'); // Import the User model
const bcrypt = require('bcrypt');       // For password comparison
const jwt = require('jsonwebtoken');    // For generating JWTs

exports.loginUse = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send({ message: 'Username and password are required.' });
  }

  try {
    // 1. Find the user by username in the database
    const user = await User.findOne({ username });

    if (!user) {
      // User not found
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    // 2. Compare the provided password with the hashed password from the database
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      // Passwords do not match
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    // 3. If credentials are valid, generate a JSON Web Token (JWT)
    // The payload typically contains non-sensitive user information
    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET, // Your secret key from .env
      { expiresIn: '1h' } // Token expires in 1 hour
    );

    // 4. Send the token back to the client
    res.status(200).send({ token: token, message: 'Login successful!' });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).send({ message: 'Internal server error during login.' });
  }
};
