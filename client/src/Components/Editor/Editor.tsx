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
}
