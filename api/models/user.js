// models/User.js

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, // Ensure usernames are unique
    trim: true,
    lowercase: true,
  },
  password: { // This will store the HASHED password
    type: String,
    required: true,
  },
  // You can add more fields here, e.g., email, roles, etc.
});

module.exports = mongoose.model('User', userSchema);
