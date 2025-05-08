import React from "react";

import { useNoteStore, Note } from "../../store.ts"
import { useNavigate } from "react-router-dom"

const defaultNewNote : Note = {
    id : Date.now(),
    title : 'Untitled',
    creationDate : new Date(),
    lastEdited : new Date(),
    categories : [],
    text : ''
}

type newNoteProp = {
    newNote?  : Note 
    label? : React.ReactNode
}

export default function CreateNewNote ({ newNote = defaultNewNote, label } : newNoteProp ) {
    const navigate = useNavigate();
    const addNote = useNoteStore((state) => state.addNote)

    if(label) return(
        <div>
            <div 
                key={newNote.id} 
                onClick={() => {
                    addNote(newNote)
                    navigate(`./${newNote.id}`)
                }}>  
            {label}
            </div>
        </div>)

    return(
    <div>
        <div 
            key={newNote.id} 
            onClick={() => {
                addNote(newNote)
                navigate(`./${newNote.id}`)
            }}
            className="note-box"
        >  
        +
        </div>
    </div>)
}


