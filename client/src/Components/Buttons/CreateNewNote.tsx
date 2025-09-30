import React, { useEffect } from "react";

import { useNoteStore, Note } from "../../store.ts"
import { useNavigate } from "react-router-dom"
import dayjs, { Dayjs } from "dayjs";
import Fab from '@mui/material/Fab';
import useUserProfile from '../../Hooks/useUserProfile.ts';

const defaultNewNote = {
    id: '',
    title: '',
    creationDate: window.timeMachine as Dayjs ?? dayjs(),
    lastEdited: window.timeMachine as Dayjs ?? dayjs(),
    categories: [],
    text: '',
    user: ''
}

export const SaveNewNoteOnDb = async (note: Note) => {
    try {
        const response = await window.APIHost.post(`/api/users/${window.getUserID}/notes/`, note);
        console.log("New note created with id: ", response.data);
        return response.data;
    } catch (error) {
        console.error('Error saving note on DB:', error);
    }
}  

export default function CreateNewNote () {
    const navigate = useNavigate();
    const addNote = useNoteStore((state) => state.addNote)
    const {userData, loading, error} = useUserProfile();

    useEffect(() => {
        if (error){
            navigate('/login');
            console.error(error);
        }
    }, [error, navigate]);

    const SaveNewNoteOnDb = async (note: Note) => {
        try {
            const response = await window.APIHost.post(`/api/users/${window.getUserID}/notes/`, note);
            console.log("New note created with id: ", response.data);
            return response.data;
        } catch (error) {
            console.error('Error saving note on DB:', error);
    }   
}

    const handleClck = async () => {
        const newId = await SaveNewNoteOnDb({...defaultNewNote, user: userData?.id});
        if(!newId) return console.log("Error creating new note on client. NewId is undefined");
        const newNote = {...defaultNewNote, id: newId};
        addNote(newNote);
        navigate(`./${newId}`);
    }

    return(
        <Fab color="primary" aria-label="+" onClick={handleClck}>
            +
        </Fab>
    )
}


