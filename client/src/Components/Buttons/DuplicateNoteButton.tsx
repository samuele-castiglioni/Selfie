import React from "react";
import CreateNewNote from "./CreateNewNote.tsx";
import { useNoteStore } from "../../store.ts";

export default function DuplicateNoteButton ({noteId} : {noteId : number}) {
    const duplicateNote = useNoteStore.getState().notes[noteId]
    duplicateNote.id = Date.now()

    return <div>
        <CreateNewNote 
            newNote={duplicateNote} 
            label={<button>Duplicate note</button>}/>
    </div>
}