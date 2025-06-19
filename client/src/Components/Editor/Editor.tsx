import {  BoldItalicUnderlineToggles, linkPlugin, MDXEditor, MDXEditorMethods, UndoRedo, headingsPlugin, listsPlugin, quotePlugin, thematicBreakPlugin, toolbarPlugin, diffSourcePlugin, CodeToggle, DiffSourceToggleWrapper, markdownShortcutPlugin } from '@mdxeditor/editor'
import React, { useEffect, useRef, useState } from 'react'
import { useNoteStore } from '../../store.ts'

export default function Editor({ noteId, editable } : {noteId : number, editable : boolean}) {
    const EditorRef = useRef<MDXEditorMethods>(null)
    const [title, setTitle] = useState(useNoteStore.getState().getTitle(noteId))

    useEffect(() => useNoteStore.getState().setTitle(noteId, title),[title, noteId])

    if (editable) return <div>
      <input type="text" onChange={(e) => setTitle(e.target.value)} value={title} /> 
      <MDXEditor 
        markdown={useNoteStore.getState().getText(noteId)}
        ref={EditorRef}
        onChange={() => {
            useNoteStore.getState().updateText(noteId, EditorRef.current?.getMarkdown() + '')
        }}
        plugins={[toolbarPlugin({
            toolbarClassName: 'my-classname',
            toolbarContents: () => (
              <>
                <UndoRedo />
                <BoldItalicUnderlineToggles />
                <CodeToggle />
                <DiffSourceToggleWrapper>
                  <UndoRedo />
                </DiffSourceToggleWrapper>
              </>
            )
          }),
          diffSourcePlugin({ diffMarkdown: useNoteStore.getState().getText(noteId), viewMode: 'rich-text' }),
          headingsPlugin(), markdownShortcutPlugin(), listsPlugin(), quotePlugin(), thematicBreakPlugin(), linkPlugin()]}/></div>
      else return <div>{useNoteStore.getState().getTitle(noteId) || 'Untitled'}
        <MDXEditor 
          markdown={useNoteStore.getState().getText(noteId)}
          readOnly={true}
          plugins={[ diffSourcePlugin({ diffMarkdown: useNoteStore.getState().getText(noteId), viewMode: 'rich-text'})]} />
      </div>

}
