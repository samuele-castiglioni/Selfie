// script for storing credentials on mongo

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: true,
  },
  surname: {
    type: String,
    trim: true,
    required: true,
  },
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
  email: {
    type: String,
    required: false
  },
  cellphone: {
    type: String,
    required: false
  },
  subscriptions: {
    type: [Schema.Types.ObjectId],
    required: false,
  }, time: {
    type: Date,
    required: false,
  }
});

module.exports = mongoose.model('User', userSchema);
