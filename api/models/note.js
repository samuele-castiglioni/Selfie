const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const NoteSchema = new Schema({
    title: {type: String, default: 'Untitled Note',},
    text: {type: String,default: '',},
    creationDate: {type: Date, required: true},
    lastEdited: {type: Date, required:true},
    categories: [{type: String}],
    user: {type: Schema.Types.ObjectId, required: true}
});

module.exports = mongoose.model('Note', NoteSchema);