import React, { useState } from "react";
import { useNoteStore } from '../store.ts';

export const OptionsCategories = ({noteId} : {noteId : number}) => {
    const notes = useNoteStore((state) => state.notes); 
    const categories = useNoteStore((state) => state.categories);
    const addCategory = useNoteStore((state) => state.addCategory);

    const currentNote = notes[noteId];
    
    const addCategoryToNote = useNoteStore((state) => state.addCategoryToNote);
    const removeCategoryFromNote = useNoteStore((state) => state.removeCategoryFromNote);

    const [isEditing, setIsEditing ] = useState<Boolean>(false);

    if(!currentNote) throw new Error("The note doesn't exist")

    const RemoveCurrentCategories  = ()  => {
        return <div> {currentNote.categories.map((category) => {
            return <span key={`option-to-remove-category-${category}`}>
                <span onClick={() => removeCategoryFromNote(noteId, category)}> x </span>
                {category}
            </span>
        })} </div>
    }

    const InputCategory = () => {
        const handleChange = (e : React.KeyboardEvent<HTMLInputElement>) => {
            const input = e.currentTarget.value.trim()
            if(e.key==='Enter' && input) {
                addCategory(input);
                addCategoryToNote(noteId, input);
                e.currentTarget.value = '';
            }
        }
        
        return <input
            type="text"
            id={`add-${noteId}`}
            onKeyDown={handleChange}
            autoComplete="off"
        ></input>
    }

    const AddAvailableCategories = () => {
        return <div>
            {Object.keys(categories).map((category) => {
            if(categories[category].includes(noteId)) return null
            return <div key={`option-to-add-category-${category}`}
                onClick={() => addCategoryToNote(noteId, category)}>{category}
            </div>
        })}
        </div>
    }

    const CurrentCategories = () => {
        return <div> {currentNote.categories.map((category) => {
            return <span key={`option-to-remove-category-${category}`}>
                {category}
            </span>
        })} </div> 
    }

    return <div>
       { !isEditing && <div 
        id='display-categories' 
        onClick={() => setIsEditing(!isEditing)}>
            Categories: 
            <CurrentCategories/>
        </div>}

        { isEditing && <div id='edit-categories'>
            <button onClick={() => setIsEditing(!isEditing)}> x </button>
            <RemoveCurrentCategories/>
            <InputCategory/>
            <AddAvailableCategories/>
        </div>}
    </div>
}