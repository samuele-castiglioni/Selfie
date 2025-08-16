const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SubscriptionSchema = new mongoose.Schema({
    endpoint : { type : String, unique : true, required : true },
    expirationTime : { type : Number, required : false },
    keys : {
        auth : String,
        p256dh : String
    }
})

module.exports = mongoose.model('Subscription', SubscriptionSchema);
