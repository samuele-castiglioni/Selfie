import React from "react";
import {
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { useNoteStore } from "../store.ts";
import { useNavigate } from "react-router-dom";
import { NoteBoxModal } from "./NoteBoxModal.tsx";
import ReactMarkdown from 'react-markdown';
import { Dayjs } from "dayjs";

type Props = {
  currentNoteId?: string | null;
  category?: string | null;
  className?: string | null;
};

export default function NoteBox({ currentNoteId, category }: Props) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const list = useNoteStore((state) => state.list);
  const notes = useNoteStore((state) => state.notes);
  const navigate = useNavigate();

  const filteredList = () => {
    if (currentNoteId) 
      return list.filter(noteId => noteId !== currentNoteId);
    if (category) 
      return list.filter(noteId => useNoteStore.getState().categories[category]?.includes(noteId) || false);
    return list;
  };

  const TextPreview: React.FC<{ text: string }> = ({ text }) => {
    const plainText = text.replace(/<[^>]*>/g, '');
    //return plainText.length > 200 ? plainText.substring(0, 200) + '...' : plainText;
    return <ReactMarkdown>{plainText.length > 200 ? plainText.substring(0, 200) + '...' : plainText}</ReactMarkdown>;
  };

  const formatDate = (date?: Dayjs) => {
    if (!date) return "-";
    return date.format("DD/MM/YYYY");
  };

  const BoxContent = ({ noteId }: { noteId: string }) => {
  const note = notes[noteId];
  if (!note) return null;

  return (
    <Grid sx={{ width: { xs: '100%', sm: '50%', md: '33.33%', lg: '25%' } }}>
      <Card 
        sx={{ 
          height: '300px',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'transform 0.2s, box-shadow 0.2s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: 4
          }
        }}
        onClick={() => navigate(`/notes/${noteId}`)}
      >
        <CardContent sx={{ flexGrow: 1, overflow: 'hidden' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography 
              variant="h6" 
              component="h2" 
              sx={{ 
                fontWeight: 'bold',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}
            >
              {note.title || 'Senza titolo'}
            </Typography>
            
            <Box onClick={(e) => e.stopPropagation()}>
              <NoteBoxModal noteId={noteId} />
            </Box>
          </Box>

          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 8,
              WebkitBoxOrient: 'vertical',
              lineHeight: 1.4,
              textAlign: 'left'
            }}
          >
            <TextPreview text={note.text}/>
          </Typography>
        </CardContent>

        <CardActions sx={{ display: 'flex', justifyContent: 'space-between', padding: 2, borderTop: 1, borderColor: 'divider' }}>
          <Typography variant="caption" color="text.secondary">
            {formatDate(note.lastEdited || note.creationDate)}
          </Typography>
          
          {note.categories && note.categories.length > 0 && (
            <Typography variant="caption" color="primary">
              {note.categories[0]}
              {note.categories.length > 1 && ` +${note.categories.length - 1}`}
            </Typography>
          )}
        </CardActions>
      </Card>
    </Grid>
  );
};

  return (
    <Grid container spacing={2}>
      {filteredList().map((noteId) => (
        <BoxContent key={noteId} noteId={noteId} />
      ))}
    </Grid>
  );
}
