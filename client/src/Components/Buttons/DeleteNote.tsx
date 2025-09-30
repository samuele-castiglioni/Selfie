import { useNoteStore } from "../../store.ts";

const deleteNotefromDB = async ({noteId} : {noteId : string}) =>{
    try{
        await window.APIHost.delete(`/api/users/${window.getUserID}/notes/${noteId}`);
        console.log("Note deleted from DB with id: ", noteId);
    }catch(error){
        console.error("Failed to delete note from DB", error);
    }
}

export default async function DeleteNote({noteId} : {noteId : string}) {
    await deleteNotefromDB({noteId});
    useNoteStore.getState().deleteNote(noteId);
    console.log("Note deleted with id: ", noteId);
}