import { useEffect } from "react";
import {
  Container,
  Box,
  Button,
  Typography,
  Breadcrumbs,
  Paper,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { Link } from 'react-router';
import { Notes, useNoteStore } from '../store.ts';
import { useParams } from 'react-router-dom';
import { OptionsCategories } from '../Components/OptionsCategories.tsx';
import Editor from '../Components/Editor/Editor.tsx';
import { useLocalStorage } from "../Hooks/useLocalStorage.ts";
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export default function NotePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const notes = useNoteStore((state) => state.notes);
  const noteId = Number(useParams().noteId);
  const currentNote = notes[noteId];

  useEffect(() => {
    const interval = setInterval(() => { SaveOnDB(); }, 300000);
    return () => clearInterval(interval);
  }, []);

  if (!currentNote) {
    return (
      <Container>
        <Typography variant="h4">Nota non trovata</Typography>
      </Container>
    );
  }

  const SaveOnDB = () => {
    const note: Notes = useLocalStorage('notes').getItem();
    window.APIHost.put(`/api/users/:${42}/notes/:${noteId}`, {
      id: currentNote.id,
      title: currentNote.title,
      creationDate: currentNote.creationDate,
      lastEdited: currentNote.lastEdited,
      categories: currentNote.categories,
      text: currentNote.text,
      user: currentNote.user
    })
    .then(response => console.log(response));
  };



  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Breadcrumb e controlli */}
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          aria-label="breadcrumb"
          sx={{ mb: 2 }}
        >
          <Link to="/notes" style={{ textDecoration: 'none' }}>
            <Typography color="primary">Home</Typography>
          </Link>
          <Typography color="text.primary">{currentNote.title || 'Nota senza titolo'}</Typography>
        </Breadcrumbs>

        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: isMobile ? 'column' : 'row',
          gap: 2
        }}>
          <Typography variant="h4" component="h1">
            {currentNote.title || 'Nuova Nota'}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <OptionsCategories noteId={noteId} />
            <Button 
              variant="contained" 
              onClick={SaveOnDB}
              size={isMobile ? "small" : "medium"}
            >
              Salva
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Editor */}
      <Paper 
        elevation={1} 
        sx={{ 
          p: isMobile ? 1 : 3,
          minHeight: '400px'
        }}
      >
        <Editor noteId={noteId} editable={true} />
      </Paper>
    </Container>
  );
}