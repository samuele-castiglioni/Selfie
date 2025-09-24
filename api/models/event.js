const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const EventSchema = new Schema({
    title: {type: String, required: true},
    start: {type: Date, required: true},
    end: {type: Date, required: false},
    repeat: {type: String, required: false},
    location: {type: String, required: false},
    notification: {type: Schema.Types.ObjectId, required: false},
    activity: {type: Boolean, required: false},
    user: {type: Schema.Types.ObjectId, required: true}
});

module.exports = mongoose.model('Event', EventSchema); 