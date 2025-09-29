import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Box,
  Typography,
  useTheme,
  useMediaQuery
} from "@mui/material";
import NoteBox from "../Components/NoteBox.tsx";
import CreateNewNote from "../Components/Buttons/CreateNewNote.tsx";
import OrderNotes from "../Components/Buttons/OrderNotes.tsx";
import FilterByCategory from '../Components/FilterByCategory.tsx';
import { Note, useNoteStore } from "../store.ts";
import useUserProfile from '../Hooks/useUserProfile.ts';
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

export default function NotesApp() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const {userData, loading, error} = useUserProfile();

  useEffect(() => {
    if (error){
      navigate('/login');
      console.error(error);
    }
  }, [error, navigate]);
  
  const loadCategories = (categories: string[], noteId: string) => {
    categories.forEach(category => {
      useNoteStore.getState().addCategory(category);
      useNoteStore.getState().addCategoryToNote(noteId, category);
    });
  };

  const fetchNotesFromDBLoadOnStore = async () => {
    try{
      const response = await window.APIHost.get(`/api/users/${userData?.id}/notes`);
      const temp: Record<number, Note> = Object.fromEntries(
        response.data.map((data: Note) => {
          const processedNote = {
            ...data,
            creationDate: dayjs(data.creationDate), 
            lastEdited: dayjs(data.lastEdited)      
          };
          return [data.id, processedNote];
        }));
      Object.values(temp).forEach((note) => {
        useNoteStore.getState().addNote(note);
        loadCategories(note.categories, note.id);});
      console.log("Notes loaded from DB: ", response.data);
    }catch(error){
      console.error("Error loading notes from DB: ", error);
    }
  }

  useEffect(() => {
    if (userData?.id)fetchNotesFromDBLoadOnStore();
  }, [userData?.id]);

  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const handleFilter = (category: string | null) => {
    if (category === categoryFilter) return setCategoryFilter(null);
    setCategoryFilter(category);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'stretch' : 'center',
          gap: 2,
          mb: 4
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom>
          My Notes
        </Typography>
        
        <Box sx={{ 
          display: 'flex', 
          gap: 2,
          flexDirection: isMobile ? 'column' : 'row'
        }}>
          <OrderNotes />
          <FilterByCategory sendCategoryFilter={handleFilter} />
          <CreateNewNote />
        </Box>
      </Box>
      <NoteBox category={categoryFilter} />
    </Container>
  );
}

