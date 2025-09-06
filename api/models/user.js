// script for storing credentials on mongo

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true, 
    trim: true,
    lowercase: true,
  },
  password: { 
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('User', userSchema);
