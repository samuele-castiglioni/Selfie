const Event = require('../models/event');
const asyncHandler = require('express-async-handler');

exports.eventList =(req, res, next) => {
    res.send(`Requested all events`);
}

exports.userEventList = (req, res, next) => {
    res.send(`Requested all events of user ${req.params.userID}`);
}

exports.eventGET = (req, res, next) => {
    res.send(`Requested event ${req.params.eventID} of user ${req.params.userID}`);
}

exports.eventPOST = (req, res, next) => {
    
}

exports.eventDELETE = (req, res, next) => {

}