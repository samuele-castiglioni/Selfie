const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PomodoroSchema = new Schema({
    cycles: {type: Number, required: true},
    studyTime: {type: Number, required: true},
    restTime: {type: Number, required: true},
    completed: {type: Number, required: true},
    scheduled: {type: Date, required: true},
    user: {type: Schema.Types.ObjectId, required: true}
})

module.exports = mongoose.model('Pomodoro', PomodoroSchema);