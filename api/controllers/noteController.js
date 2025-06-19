const Note = require('../models/note');
const asyncHandler = require('express-async-handler');

exports.noteList =(req, res, next) => {
    res.send(`Requested all notes`);
}

exports.userNoteList = (req, res, next) => {
    res.send(`Requested all notes of user ${req.params.userID}`);
}

exports.noteGET = (req, res, next) => {
    res.send(`Requested note ${req.params.noteID} of user ${req.params.userID}`);
}

exports.notePOST = (req, res, next) => {
    
}

exports.notePUT = (req, res, next) => {
    
}

exports.noteDELETE = (req, res, next) => {

}