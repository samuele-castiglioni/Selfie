import React from "react";
import { useNoteStore } from "../../store.ts";

export default function OrderNotes () {
    const orderNotesList = useNoteStore((state) => state.orderNotesList)

    return <div className='flex-column'>
        order by
        <button onClick={() => orderNotesList('title')}> Title </button>
        <button onClick={() => orderNotesList('newest')}> Newest </button>
        <button onClick={() => orderNotesList('oldest')}> Oldest </button>
        <button onClick={() => orderNotesList('longest')}> longest </button>
        <button onClick={() => orderNotesList('shortest')}> shortest </button>
    </div>;

    
}