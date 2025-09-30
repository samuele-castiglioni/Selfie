const mongoose = require('mongoose');
const Event = require('../models/event');
const Notification = require('../models/notification');
const User = require('../models/user');
const asyncHandler = require('express-async-handler');

exports.eventList =(req, res, next) => {
    res.send(`Requested all events`);
}

exports.userEventList = async (req, res, next) => {
    console.log('requested all events of user ' + req.params.userID);
    const eventsD = await Event.find({user: req.params.userID});
    let eventIDs = [];
    const events = eventsD.map((doc) => {
        let event = doc.toObject();
        event.id = doc.id;
        eventIDs.push(event._id);
        return event;
    })
    const notificationsD = await Notification.find({event: {$in: eventIDs}});
    for (const doc of notificationsD) {
        let notification = doc.toObject();
        const i = events.findIndex((e) => {
            return e._id.equals(notification.event);
        });
        console.log(notification);
        notification.ack = undefined;
        notification.event = undefined;
        notification._id = undefined;
        notification.__v = undefined;
        console.log(i);
        console.log(events[i]);
        events[i].notification = notification;
    };
    console.log(events);
    res.json(events.map((e) => {
        e._id = undefined;
        e.__v = undefined;
        e.user = undefined;
        return e;
    }));
}

exports.eventGET = (req, res, next) => {
    res.send(`Requested event ${req.params.eventID} of user ${req.params.userID}`);
}

exports.eventPOST = async (req, res, next) => {
    if (!await User.exists({_id: req.params.userID})) {
        return next(new Error('Nonexistent user'));
    }

    const e = {
        title: req.body.title,
        start: req.body.start,
        end: req.body.end,
        rrule: req.body.rrule,
        location: req.body.location,
        activity: req.body.activity,
        user: req.params.userID
    }
    const event = new Event(e);
    try {
        await event.save();
    } catch (err) {
        res.status(400);ù
        return;
    }
    if (req.body.notification){
        const n = {
            date: req.body.notification.date,
            repeat: req.body.notification.repeat,
            methods: req.body.notification.methods.slice(),
            ack: false,
            event: event._id
        }
        try {
            const notification = new Notification(n);
            await notification.save();
        } catch (err) {
            res.status(400);
            return;
        }
    }
    console.log(`created event with id ${event.id}`);
    res.json(event.id);
}

exports.eventPUT = async (req, res, next) => {
    const event = await Event.findById(req.params.eventID);
    if (event === null) {
        return next(new Error('Nonexistent event'))
    }
    if (event.user.toString() !== req.params.userID) {
        return next(new Error('Mismatching user and event'));
    }
    const e = {
        title: req.body.title,
        start: req.body.start,
        end: req.body.end,
        rrule: req.body.rrule,
        location: req.body.location,
        activity: req.body.activity,
    }
  // TODO keep those logs?
    console.log(e);
    try {
        event.set(e);
        await event.save();
    } catch (err) {
        res.status(400);
        return;
    }
    if (!req.body.notification) {
        await Notification.findOneAndDelete({event: event._id});
        res.json(event.id);
        return next();
    }
    console.log('entered notification exclusive zone');
    const n = {
        methods: req.body.notification.methods.slice(),
        repeat: req.body.notification.repeat,
        date: req.body.notification.date,
        ack: false,
        event: event._id
    }
    const notificationD = await Notification.findOne({event: event._id})
    
    if (notificationD === null) {
        try {
            await new Notification(n).save();
            res.json(event.id);
            return next();
        } catch (err) {
            res.status(400);
            return;
        }
    }

    const notification = notificationD.toObject();
    let mod = false;
    if (n.repeat !== notification.repeat) {
        mod = true;
        notificationD.set('repeat', n.repeat);
    }
    if (n.date !== notification.date) {
        mod = true;
        notificationD.set('date', n.date);
    }
    if (n.methods.length !== notification.methods.length || n.methods.some(m => notification.methods.every(method => m !== method))){
        mod = true;
        notificationD.set('methods', n.methods);
    }
    if (mod) {
        notificationD.set('ack', false);
    }
    const saved = await notificationD.save();
    console.log('updated notification');
    console.log(saved.toObject());
    res.json(event.id);
}

exports.eventDELETE = async (req, res, next) => {
    try {
        const event = await Event.findById(req.params.eventID);
        if (event === null) return next(new Error('Nonexistent event'));
        if (event.user.toString() !== req.params.userID) return next(new Error('Mismatching user and event'))
            await Notification.findOneAndDelete({event: req.params.eventID});
        await Event.findByIdAndDelete(req.params.eventID);
        res.status(200);
    } catch (err) {
        res.status(400);
    }

}
