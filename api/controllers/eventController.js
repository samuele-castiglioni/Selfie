const Event = require('../models/event');
const Notification = require('../models/notification')
const asyncHandler = require('express-async-handler');

exports.eventList =(req, res, next) => {
    res.send(`Requested all events`);
}

exports.userEventList = (req, res, next) => {

    var tmp = [{id:3, start: new Date('2025-06-19T10:00:00'), end: new Date('2025-06-19T12:00:00'), location: 'here', notification:'none'}]
    res.json(tmp);
}

exports.eventGET = (req, res, next) => {
    res.send(`Requested event ${req.params.eventID} of user ${req.params.userID}`);
}

exports.eventPOST = (req, res, next) => {
    
}

exports.eventPUT = (req, res, next) => {
    
}

exports.eventDELETE = (req, res, next) => {

}