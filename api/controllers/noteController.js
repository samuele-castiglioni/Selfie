const Note = require('../models/note');
const asyncHandler = require('express-async-handler');

exports.noteList =(req, res, next) => {
    res.send(`Requested all notes`);
}

exports.userNoteList = (req, res, next) => {
    res.send([{
        "id" : 1,
        "title" : "Titolo 1",
        "creationDate" : new Date,
        "lastEdited" : new Date,
        "categories" : ["uno", "due"],
        "text" : "TESTO",
        "user" : 42
    },{
        "id" : 2,
        "title" : "Titolo 2",
        "creationDate" : new Date,
        "lastEdited" : new Date,
        "categories" : ["uno", "tre"],
        "text" : "TESTO",
        "user" : 42
    }]
)
}

exports.noteGET = (req, res, next) => {
    
}

exports.notePOST = (req, res, next) => {
    
}

exports.notePUT = (req, res, next) => {
    res.send(`Note modified. Data.`)
}

exports.noteDELETE = (req, res, next) => {
    res.send(`Note deleted. Data: ${req}`)
}

exports.categoriesGET = (req, res, next) => {

}