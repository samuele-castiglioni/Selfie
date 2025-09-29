import { Note, useNoteStore } from "../../store.ts";
import Button from '@mui/material/Button';
import dayjs from "dayjs";
import useUserProfile from "../../Hooks/useUserProfile.ts";


export default function DuplicateNoteButton ({noteId} : {noteId : string}) {
    const duplicateNote = useNoteStore.getState().notes[noteId]
    const {userData, loading, error} = useUserProfile();

    const SaveNewNoteOnDb = async (note: Note) => {
    try {
        const response = await window.APIHost.post(`/api/users/${window.getUserID}/notes/`, note);
        console.log("New note created with id: ", response.data);
        return response.data;
    } catch (error) {
        console.error('Error saving note on DB:', error);
    }
}  

    const handleClick = async () => {
        const newNote = {...duplicateNote, creationDate: window.timeMachine ?? dayjs(), lastEdited: window.timeMachine ?? dayjs()};
        const newId = await SaveNewNoteOnDb(newNote);
        if(!newId) return console.log("Error duplicating note on client. NewId is undefined");
        useNoteStore.getState().addNote({...newNote, id: newId});
        console.log("Note duplicated with id: ", newId);
    }

    return(
        <Button variant="outlined" onClick={handleClick}>
            Duplicate note
        </Button>
    )
}