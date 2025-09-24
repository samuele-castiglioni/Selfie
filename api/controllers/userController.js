const User = require('../models/user');
const asyncHandler = require('express-async-handler');

exports.userList = (req, res, next) => {
    res.send(`@Everyone`);
}

exports.userGET = (req, res, next) => {
  // TODO delete
    console.log('in route');
    res.send(`Contacted user ${req.params.userID}`);
}

exports.userPOST = (req, res, next) => {
    
}

exports.userPUT = (req, res, next) => {
    
}

exports.userDELETE = (req, res, next) => {

}
