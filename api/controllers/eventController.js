const Event = require('../models/event');
const asyncHandler = require('express-async-handler');

exports.event_list = asyncHandler(async (req, res, next) => {
    res.send(`Requested all events`);
})

exports.user_event_list = asyncHandler(async (req, res, next) => {
    res.send(`Requested all events of user ${req.params.userID}`);
})

exports.event = asyncHandler(async (req, res, next) => {
    res.send(`Requested event ${req.params.eventID} of user ${req.params.userID}`);
})