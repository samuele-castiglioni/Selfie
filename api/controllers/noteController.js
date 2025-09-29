const Note = require('../models/note');
const asyncHandler = require('express-async-handler');

exports.noteList = (req, res, next) => {
    res.send(`Requested all notes`);
}

exports.userNoteList = async (req, res, next) => {
   try{
    const NotesDocument = await Note.find({user : req.params.userID});
    const Notes = NotesDocument.map((doc) => {
        let note = doc.toObject();
        note.id = doc.id;
        return note;
    });
    res.json(Notes);
    //console.log("Fetched notes from DB and sent to client: ", Notes);
   }catch(error){
    console.log("Something went wrong fetching notes frOm DB: ", error);
   }
}

exports.noteGET = (req, res, next) => {
    
}

exports.notePOST = async (req, res, next) => {
    try{
        const note = new Note({
            title: req.body.title,
            text: req.body.text,
            creationDate: req.body.creationDate,
            lastEdited: req.body.lastEdited,
            categories: req.body.categories,
            user: req.body.user
        });
        //console.log("Created new note: ", note)
        await note.save()
        res.status(201).json(note.id);
    }catch(error){
        console.log("Error saving note on DB: ", error)
        res.status(500).json({ error: "Failed to create note" });
    }
}

exports.notePUT = async (req, res, next) => {
    try{
        const updatedNote = {
            title: req.body.title,
            text: req.body.text,
            creationDate: req.body.creationDate,
            lastEdited: new Date(),
            categories: req.body.categories,
        }
        const response = await Note.updateOne({_id: req.params.noteID}, updatedNote);
        if (response.matchedCount === 0) return res.status(404).json({ error: "Note not found" });
        //console.log("Updated note on DB with id: ", req.params.noteID, " Response: ", response);
        res.status(200).json({ message: "Note updated on DB successfully" });
    }catch(error){
        console.log("Error updating note on DB: ", error);
        res.status(500).json({ error: "Error updating note on DB" });
    }
}

exports.noteDELETE = async (req, res, next) => {
    try{
        await Note.deleteOne({_id: req.params.noteID});
        //console.log("Deleted note from DB with id: ", req.params.noteID);
        res.status(200).json({ message: "Note deleted from DB successfully" });
    }catch(error){
        console.log("Error deleting note from DB: ", error);
        res.status(500).json({ error: "Failed to delete note on DB" });
    }
}

exports.categoriesGET = (req, res, next) => {

}