const User = require('../models/user');
const asyncHandler = require('express-async-handler');

exports.userList = (req, res, next) => {
    res.send(`@Everyone`);
}

exports.userGET = async (req, res, next) => {
  const userD = await User.findById(req.params.userID);
  let user = userD.toObject()
  user.password = undefined;
  user.id = userD.id;
  user._id = undefined;
  user.__v = undefined;
  res.json(user);
}

exports.userPOST = (req, res, next) => {
    
}

exports.userPUT = (req, res, next) => {
    
}

exports.userDELETE = (req, res, next) => {

}
