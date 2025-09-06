// for credential Registration

const User = require('../models/user'); // script for storing on mongo
const bcrypt = require('bcrypt');

exports.registerUser = async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) 
  {
    return res.status(400).send({message: 'Username and password are required.'});
  }

  try 
  {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).send({message: 'Username already taken.'});
  }

  // hash the password
  const saltRounds = 10; 
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  const newUser = new User(
  {
    username,
    password: hashedPassword, 
  });

  // save user 
  await newUser.save();

  res.status(201).send({message: 'User registered successfully!'});

  } 
  catch (error) 
  {
    console.error('Registration error:', error);
    res.status(500).send({message: 'Error registering user.'});
  }
};
