const Subscription = require('../models/subscription');
const asyncHandler = require('express-async-handler');

exports.subscriptionPOST = (req, res, next) => {
    const subscription = req.body;

    res.status(200).json({ 
        message: 'Subscription saved successfully',
        subscription: subscription 
    });
}
