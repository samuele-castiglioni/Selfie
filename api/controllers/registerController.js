// for credential Registration

const User = require('../models/user'); // script for storing on mongo
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');    // For managing JWTs

exports.registerUser = async (req, res, next) => {

  const { name, surname, username, password, email, cellphone } = req.body;

  if (!name || !surname || !username || !password) 
  {
    return res.status(400).send({message: 'Name, surname, username and password are required.'});
  }

  try {
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(409).send({message: 'Username already taken.'});
    }

    // hash the password
    const saltRounds = 10; 
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newUser = new User(
    {
      name,
      surname,
      username,
      password: hashedPassword, 
      email,
      cellphone,
    });

    // save user 
    await newUser.save();

    const token = jwt.sign(
      { 
        userId: newUser._id, 
        username: newUser.username, 
        name: newUser.name, 
        surname: newUser.surname, 
        email: newUser.email,
        cellphone: newUser.cellphone,
      },
      process.env.JWT_SECRET // secret key from config.env
   // uncommenting this will make the token expire
   // { expiresIn: '1h' } 
    );

    res.status(201).send({ token: token, message: 'User registered successfully!' });

  } 
  catch (error) {
    console.error('Registration error:', error);
    res.status(500).send({message: 'Error registering user.'});
  }
};
