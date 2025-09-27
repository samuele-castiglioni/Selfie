const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NotificationSchema = new Schema({
    date: {type: Date, required: true},
    methods: {type: [String], required: true},
    repeat: {type: String, required: false},
    ack: {type: Boolean, required: false},
    event: {type: Schema.Types.ObjectId, required: true, unique: true},
});

module.exports = mongoose.model('Notification', NotificationSchema);