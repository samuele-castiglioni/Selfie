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

export default function NotesApp() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const loadCategories = (categories: string[], noteId: number) => {
    categories.forEach(category => {
      useNoteStore.getState().addCategory(category);
      useNoteStore.getState().addCategoryToNote(noteId, category);
    });
  };

  const loadNotesFromDb = () => {
    window.APIHost.get(`/api/users/42/notes`)
      .then((response: any) => {
        const temp: Record<number, Note> = Object.fromEntries(
          response.data.map((data: Note) => [data.id, data])
        );
            
        Object.values(temp).forEach((note) => {
          useNoteStore.getState().addNote(note);
          loadCategories(note.categories, note.id);
        });
      })
      .catch((error: string | undefined) => {
        throw new Error(error);
      });
  };

  useEffect(() => {
    // loadNotesFromDb()
  }, []);

  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const handleFilter = (category: string | null) => {
    if (category === categoryFilter) return setCategoryFilter(null);
    setCategoryFilter(category);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Header con controlli */}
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
          Le Mie Note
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

      {/* Grid delle note */}
      <NoteBox category={categoryFilter} />
    </Container>
  );
}

