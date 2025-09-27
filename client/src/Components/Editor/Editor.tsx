import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  TextField,
  Paper,
  useTheme,
  useMediaQuery,
  Typography
} from '@mui/material';
import {
  BoldItalicUnderlineToggles,
  linkPlugin,
  MDXEditor,
  MDXEditorMethods,
  UndoRedo,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
  diffSourcePlugin,
  CodeToggle,
  markdownShortcutPlugin,
  Separator
} from '@mdxeditor/editor';
import { useNoteStore } from '../../store.ts';
import '@mdxeditor/editor/style.css';

export default function Editor({ noteId, editable }: { noteId: number, editable: boolean }) {
  const theme = useTheme();
  const EditorRef = useRef<MDXEditorMethods>(null);
  const [title, setTitle] = useState(useNoteStore.getState().getTitle(noteId));

  useEffect(() => {
    useNoteStore.getState().setTitle(noteId, title);
  }, [title, noteId]);

  // Configurazione plugins per modalità modifica con toolbar completa
  const editModePlugins = [
    toolbarPlugin({
      toolbarContents: () => (
        <div style={{ 
          display: 'flex', 
          gap: '8px', 
          alignItems: 'center',
          padding: '8px 12px',
          borderBottom: '1px solid #e0e0e0',
          flexWrap: 'wrap'
        }}>
          <UndoRedo />
          <Separator />
          <BoldItalicUnderlineToggles />
          <Separator />
          <CodeToggle />
        </div>
      )
    }),
    headingsPlugin(), 
    listsPlugin(), 
    quotePlugin(), 
    thematicBreakPlugin(), 
    linkPlugin(),
    markdownShortcutPlugin()
  ];

  if (editable) {
    return (
      <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Titolo - separato dall'editor */}
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Titolo della nota"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              fontSize: '1.5rem',
              fontWeight: 'bold',
              '& fieldset': {
                border: '2px solid',
                borderColor: 'primary.main'
              },
              '&:hover fieldset': {
                borderColor: 'primary.dark'
              }
            }
          }}
        />
        
        {/* Editor con contenitore dedicato */}
        <Paper 
          elevation={2} 
          sx={{ 
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '400px',
            overflow: 'hidden'
          }}
        >
          <Box sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column'
          }}>
            <MDXEditor 
              markdown={useNoteStore.getState().getText(noteId)}
              ref={EditorRef}
              onChange={() => {
                useNoteStore.getState().updateText(noteId, EditorRef.current?.getMarkdown() + '');
              }}
              plugins={editModePlugins}
              contentEditableClassName="prose max-w-none p-4"
            />
          </Box>
        </Paper>
      </Box>
    );
  }

  // Modalità sola lettura - layout semplificato
  return (
    <Box sx={{ width: '100%' }}>
      <Typography 
        variant="h5" 
        component="h2" 
        sx={{ 
          fontWeight: 'bold', 
          mb: 2,
          color: 'text.primary'
        }}
      >
        {useNoteStore.getState().getTitle(noteId) || 'Senza titolo'}
      </Typography>
      
      <Paper elevation={0} sx={{ p: 2, bgcolor: 'background.default' }}>
        <Box sx={{ 
          border: 'none',
          background: 'transparent'
        }}>
          <MDXEditor 
            markdown={useNoteStore.getState().getText(noteId)}
            readOnly={true}
            plugins={[]}
            contentEditableClassName="prose max-w-none"
          />
        </Box>
      </Paper>
    </Box>
  );
}
