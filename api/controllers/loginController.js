const User = require('../models/user'); 
const bcrypt = require('bcrypt');       // For password comparison
const jwt = require('jsonwebtoken');    // For generating JWTs

exports.loginUser = async (req, res, next) => {
  console.log('in func');
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send({ message: 'Username and password are required.' });
  }

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    // compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET, // secret key from .env
      { expiresIn: '1h' } 
    );

    res.status(200).send({ token: token, message: 'Login successful!' });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).send({ message: 'Internal server error during login.' });
  }
};
