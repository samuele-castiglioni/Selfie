import { Modal } from "../Modal.tsx";
import { useNoteStore } from "../../store.ts";

export default function DeleteNote({noteId} : {noteId : number}) {
    const deleteNotefromDB = () =>{
        window.APIHost.delete(`/api/users/:${42}/notes/:${noteId}`, {
            headers: {
                Authorization: `Bearer`,
            },
            data: useNoteStore.getState().notes[noteId]
        })
        .then(response => console.log(response.data))
    }

    return <>
        <Modal 
            label={`delete-modal-note-${noteId}`}
            openButtonName={'Delete Note'}
            closeButtonName={'Go back'}>
            <div> Are you sure you want to delete this note? </div>
            <button onClick={() => {
                useNoteStore.getState().deleteNote(noteId)
                if(!useNoteStore.getState().notes[noteId])
                deleteNotefromDB()
            }
                }> Delete Note </button>
        </Modal>
    </>
}