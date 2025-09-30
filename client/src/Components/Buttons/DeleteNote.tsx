import { useNoteStore } from "../../store.ts";

const deleteNotefromDB = async ({noteId} : {noteId : string}) =>{
    try{
        await window.APIHost.delete(`/api/users/${window.getUserID}/notes/${noteId}`);
    }catch(error){
    }
}

export default async function DeleteNote({noteId} : {noteId : string}) {
    await deleteNotefromDB({noteId});
    useNoteStore.getState().deleteNote(noteId);
}