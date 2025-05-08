import React from "react";
import { Link } from 'react-router'
import { useNoteStore } from '../store.ts';
import { useParams } from 'react-router-dom';
import { OptionsCategories } from '../Components/OptionsCategories.tsx';
import Editor from '../Components/Editor/Editor.tsx';


export default function NotePage() {
    const notes = useNoteStore((state) => state.notes);
    const noteId = Number(useParams().id);
    const currentNote = notes[noteId] ?? null;

    if(currentNote === null) throw new Error("Missing parameter to open notePage: noteId");
    
    return(<div className='wrapper'>        
        <Link to="/protected/notes"> Home </Link>
        <Editor  noteId={noteId} editable={true}/>
        <OptionsCategories noteId={noteId}/>
    </div>);
};

