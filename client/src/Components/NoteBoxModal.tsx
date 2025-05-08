import React from "react";
import { Modal } from "./Modal.tsx";
import DeleteNote from "./Buttons/DeleteButton.tsx";
import CopyToClipboard from "./Buttons/CopyToClipboardButton.tsx";
import DuplicateNoteButton from "./Buttons/DuplicateNoteButton.tsx";

export const NoteBoxModal = ({noteId} : {noteId : number}) => {
    return <div>
        <Modal label={`note-box-modal-${noteId}`}>
            <CopyToClipboard noteId={noteId}/>
            <DuplicateNoteButton noteId={noteId}/>
            <DeleteNote noteId={noteId}/>
        </Modal>
    </div>
}