import React from "react";
import DeleteNote from "./Buttons/DeleteNote.tsx";
import CopyToClipboard from "./Buttons/CopyToClipboardButton.tsx";
import DuplicateNoteButton from "./Buttons/DuplicateNoteButton.tsx";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400, 
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    pt: 2,
    px: 4,
    pb: 3,
}

function DeleteNoteModal({noteId} : {noteId : string}) {
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleDeleteNote = async () => {
        await DeleteNote({noteId});
        handleClose();
    }

    return <React.Fragment>
        <Button onClick={handleOpen}> Delete note </Button>
        <Modal open={open} onClose={handleClose}>
            <Box sx={{...style, width: 300, textAlign: 'center'}}>
                <Button onClick={handleDeleteNote}>Confirm Delete</Button>
                <Button onClick={handleClose}>Cancel</Button>
            </Box>
        </Modal>
    </React.Fragment>;
}

export const NoteBoxModal = ({noteId} : {noteId : string}) => {
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return <React.Fragment>
        <Button onClick={handleOpen}> Settings </Button>
        <Modal open={open} onClose={handleClose} aria-labelledby={`modal-note-${noteId}`} aria-describedby={`modal-description-note-${noteId}`}>
            <Box sx={{...style, width: 300, textAlign: 'center'}}>
                <CopyToClipboard noteId={noteId}/>
                <DuplicateNoteButton noteId={noteId}/>
                <DeleteNoteModal noteId={noteId}/>
                <Button onClick={handleClose}> Close </Button>
            </Box>
        </Modal>
    </React.Fragment>
}