import React, { useEffect, useState } from "react";

import NoteBox from "../Components/NoteBox.tsx";
import CreateNewNote from "../Components/Buttons/CreateNewNote.tsx";

import OrderNotes from "../Components/Buttons/OrderNotes.tsx";
import FilterByCategory from '../Components/FilterByCategory.tsx';

import axios from 'axios'

export default function NotesApp() {
  const [ CategoryFilter, setCategoryFilter ] = useState<string | null>(null)

  const handleFilter = (category : string | null) => {
    if(category === CategoryFilter) return setCategoryFilter(null)
    setCategoryFilter(category)
  }

  //useState(() => {}, [])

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

