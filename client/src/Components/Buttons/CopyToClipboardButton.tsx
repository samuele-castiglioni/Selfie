import React from "react";
import { useNoteStore } from "../../store.ts";

export default function CopyToClipboard({noteId} : {noteId : string}) {
    return <button 
        onClick={() => {
        navigator.clipboard.writeText(
        useNoteStore.getState().getTitle(noteId) + '\n' +
        useNoteStore.getState().getText(noteId).replace(/<[^>]*>/g, ''))
    }}> Copy note content to clipboard </button>
}