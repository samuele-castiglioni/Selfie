import React from "react";
import { useNoteStore } from "../store.ts";
import { useNavigate } from "react-router-dom";
import Editor from "./Editor/Editor.tsx";
import { NoteBoxModal } from "./NoteBoxModal.tsx";

type props = {
    currentNoteId? : number | null
    category? : string | null
    className? : string | null
}

export default function NoteBox ({currentNoteId, category} : props) {
    const list = useNoteStore((state) => state.list)
    const getTitle = useNoteStore((state) => state.getTitle)
    const navigate = useNavigate();

    const filteredList = () => {
        if(currentNoteId) 
            return list.filter(noteId => noteId !== currentNoteId)
        if(category) 
            return list.filter(noteId => useNoteStore.getState().categories[category].includes(noteId))
        return list
    }

    const BoxContent = ({noteId} : {noteId : number}) => {
        return <div key={noteId} className="note-box" onClick={() => navigate(`/protected/notes/${noteId}`)}>
                {getTitle(noteId)}
                <div onClick={(e) => e.stopPropagation()}>
                    <NoteBoxModal noteId={noteId}/>
                </div>
                <Editor noteId={noteId} editable={false}/>
            </div>
    }
    
    return(<>
            {filteredList().map((noteId) => <BoxContent key={noteId} noteId={noteId}/>)}
        </>
    );
};

