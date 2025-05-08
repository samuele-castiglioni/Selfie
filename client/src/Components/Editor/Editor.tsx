import React from "react";
import MDEditor from '@uiw/react-md-editor'
import { useNoteStore } from "../../store.ts";

export default function Editor({ noteId, editable } : {noteId : number, editable : boolean}) {
  const getText = useNoteStore((state) => state.getText)
  const updateText = useNoteStore((state) => state.updateText)

  const handleValueChange = (value: String | undefined) => 
    {
        updateText(noteId, typeof value == "string" ? value : '')
    }

  return (
    <div className="container">
      <MDEditor
        value = {getText(noteId)}
        onChange = {handleValueChange}
        preview = {editable ? "edit" : "preview"}
        hideToolbar = {!editable}
      />
      <MDEditor.Markdown source={getText(noteId)} style={{ whiteSpace: 'pre-wrap'}} />
    </div>
  );
}