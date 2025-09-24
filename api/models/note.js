const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const NoteSchema = new Schema({
    title: {type: String, required: true},
    text: {type: String, required: true},
    creationTime: {type: Date, required: true},
    lastEdited: {type: Date, required:true},
    categories: [{type: String}],
    user: {type: Schema.Types.ObjectId, required: true}
});

module.exports = mongoose.model('Note', NoteSchema);