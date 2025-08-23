import React, { useEffect, useState } from "react";

import NoteBox from "../Components/NoteBox.tsx";
import CreateNewNote from "../Components/Buttons/CreateNewNote.tsx";

import OrderNotes from "../Components/Buttons/OrderNotes.tsx";
import FilterByCategory from '../Components/FilterByCategory.tsx';

import {Note, useNoteStore} from "../store.ts"


export default function NotesApp() {
  const loadCategories = (categories : string[], noteId : number) => {
    categories.forEach(category => {
      useNoteStore.getState().addCategory(category)
      useNoteStore.getState().addCategoryToNote(noteId, category)
      })
  }

  const loadNotes = () => {
    window.APIHost.get(`/api/users/42/notes`)
      .then((response : any) => {
          const temp : Record<number, Note> = Object.fromEntries(response.data.map((data : Note) => [data.id, data]))
            
          Object.values(temp).forEach((note) => {
          useNoteStore.getState().addNote(note)
          loadCategories(note.categories, note.id)
          })
      })
      .catch((error: string | undefined) => {
          throw new Error(error)
      })
  }
  
  // API call
  useEffect(() => {
    loadNotes()
  }, [])


  const [ CategoryFilter, setCategoryFilter ] = useState<string | null>(null)

  const handleFilter = (category : string | null) => {
    if(category === CategoryFilter) return setCategoryFilter(null)
    setCategoryFilter(category)
  }

  return (
    <div className="wrapper">
      <aside className="sidebar">
        <OrderNotes/>
        <FilterByCategory sendCategoryFilter={handleFilter}/>
      </aside> 
      <div className="note-box-wrapper wrapper">
        <CreateNewNote/>
        <NoteBox category={CategoryFilter}/>
      </div>
    </div>
  );
}

