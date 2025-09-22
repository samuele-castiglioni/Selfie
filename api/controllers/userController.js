const User = require('../models/user');
const asyncHandler = require('express-async-handler');
const authMiddleware = require('../middleware/AuthMiddleware');

exports.userList = (req, res, next) => {
    res.send(`@Everyone`);
}

exports.userGET = (req, res, next) => {
    authMiddleware(req, res, next);
    res.send(`Contacted user ${req.params.userID}`);
}

exports.userPOST = (req, res, next) => {
    
}

exports.userPUT = (req, res, next) => {
    
}

exports.userDELETE = (req, res, next) => {

}
