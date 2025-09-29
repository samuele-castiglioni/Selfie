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
import useUserProfile from '../Hooks/useUserProfile.ts';
import { useNavigate } from "react-router-dom";

export default function NotePage() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const notes = useNoteStore((state) => state.notes);
  const noteId = useParams().noteId as string;
  const currentNote = notes[noteId];
  const {userData, loading, error} = useUserProfile();
  const navigate = useNavigate();

  useEffect(() => {
      if (error){
        navigate('/login');
        console.error(error);
      }
    }, [error, navigate]);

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

  const SaveOnDB = async () => {
    try{
      const note = useNoteStore.getState().notes[noteId];
      const response = await window.APIHost.put(`/api/users/${window.getUserID}/notes/${noteId}`, currentNote);
      console.log("Note updated on DB: ", response.data);
    }catch(error){
      console.log("Error while updating note on DB: ", error)
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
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


      <Paper 
        elevation={1} 
        sx={{ 
          p: isMobile ? 1 : 3,
          minHeight: '400px'
        }}>
        <Editor noteId={noteId} editable={true} />
      </Paper>
    </Container>
  );
}