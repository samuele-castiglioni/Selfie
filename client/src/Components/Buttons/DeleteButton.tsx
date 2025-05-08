import React from "react";
import { Modal } from "../Modal.tsx";
import { useNoteStore } from "../../store.ts";

export default function DeleteNote({noteId} : {noteId : number}) {
    return <>
        <Modal 
            label={`delete-modal-note-${noteId}`}
            openButtonName={'Delete Note'}
            closeButtonName={'Go back'}>
            <div> Are you sure you want to delete this note? </div>
            <button onClick={() => useNoteStore.getState().deleteNote(noteId)}> Delete Note </button>
        </Modal>
    </>
}