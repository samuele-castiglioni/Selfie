import React, { useEffect, useRef, useState } from 'react';
import { Box, TextField, Paper, useTheme, Typography } from '@mui/material';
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
  CodeToggle,
  markdownShortcutPlugin,
  Separator,
  DiffSourceToggleWrapper,
  diffSourcePlugin
} from '@mdxeditor/editor';
import { useNoteStore } from '../../store.ts';
import '@mdxeditor/editor/style.css';


export default function Editor({ noteId, editable }: { noteId: string, editable: boolean }) {
  const theme = useTheme();
  const EditorRef = useRef<MDXEditorMethods>(null);
  const [title, setTitle] = useState(() => useNoteStore.getState().getTitle(noteId));

  useEffect(() => {
    useNoteStore.getState().setTitle(noteId, title);
  }, [title, noteId]);

  const editModePlugins = [
    toolbarPlugin({
      toolbarContents: () => (
        <DiffSourceToggleWrapper>
          <UndoRedo />
          <Separator />
          <BoldItalicUnderlineToggles />
          <Separator />
          <CodeToggle />
          <Separator />
        </DiffSourceToggleWrapper>
      )
    }),
    headingsPlugin(),
    listsPlugin(),
    quotePlugin(),
    thematicBreakPlugin(),
    linkPlugin(),
    markdownShortcutPlugin(),
    diffSourcePlugin()
  ];

  if (editable) {
    return (
      <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Title"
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
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto', textAlign: 'left' }}>
            <MDXEditor
              markdown={useNoteStore.getState().getText(noteId)}
              ref={EditorRef}
              onChange={() => {
                useNoteStore.getState().updateText(
                  noteId,
                  EditorRef.current?.getMarkdown() + ''
                );
              }}
              plugins={editModePlugins}
              contentEditableClassName="editor-content"
            />
          </Box>
        </Paper>
      </Box>
    );
  }

  // READ ONLY
  /*return (
    <Box sx={{ width: '100%' }}>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          fontWeight: 'bold',
          mb: 2,
          color: 'text.primary',
          textAlign: 'left'
        }}
      >
        {useNoteStore.getState().getTitle(noteId) || 'Senza titolo'}
      </Typography>

      <Paper elevation={0} sx={{ p: 2, bgcolor: 'background.default', textAlign: 'left' }}>
        <Box sx={{ border: 'none', background: 'transparent', textAlign: 'left', overflow: 'auto' }}>
          <MDXEditor
            markdown={useNoteStore.getState().getText(noteId)}
            plugins={[
              headingsPlugin(),
              listsPlugin(),
              quotePlugin(),
              thematicBreakPlugin(),
              linkPlugin(),
              markdownShortcutPlugin(),
              diffSourcePlugin()
            ]}
            contentEditableClassName="editor-content"
          />
        </Box>
      </Paper>
    </Box>
  );*/
}
