import { useEffect } from "react";
import { Link } from 'react-router'
import { Notes, useNoteStore } from '../store.ts';
import { useParams } from 'react-router-dom';
import { OptionsCategories } from '../Components/OptionsCategories.tsx';
import Editor from '../Components/Editor/Editor.tsx';
import { useLocalStorage } from "../Hooks/useLocalStorage.ts";

export default function NotePage() {
    const notes = useNoteStore((state) => state.notes);
    const noteId = Number(useParams().noteId);
    const currentNote = notes[noteId] ?? new Error("Note not found");

    const SaveOnDB = () => {
        const note : Notes  = useLocalStorage('notes').getItem()
        window.APIHost.put(`/api/users/:${42}/notes/:${noteId}`, {
            id : currentNote.id,
            title : currentNote.title,
            creationDate : currentNote.creationDate,
            lastEdited : currentNote.lastEdited,
            categories : currentNote.categories,
            text : currentNote.text,
            user : currentNote.user
          }
        )
        .then(response => console.log(response))
    }

    useEffect(() => {
        const interval = setInterval(() => { SaveOnDB() }, 300000);
        return () => clearInterval(interval);
      }, []) 
    


    return(
    <div>       
        <Link to="/notes"> Home </Link>
        <OptionsCategories noteId={noteId}/>
        <button onClick={SaveOnDB}> Save </button>
        <Editor  noteId={noteId} editable={true}/>
    </div>);
};

