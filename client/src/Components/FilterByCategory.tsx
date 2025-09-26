import React, { useState } from "react";
import { useNoteStore } from "../store.ts";

export default function FilterByCategory({ sendCategoryFilter } : {sendCategoryFilter : (data : string | null) => void}) {
    const categories = useNoteStore((state) => state.categories)
    const addCategory = useNoteStore((state) => state.addCategory)
    const removeCategory = useNoteStore((state) => state.removeCategory)
    const [isEditing, setIsEditing ] = useState<Boolean>(false)

    const Categories = () => {
        return Object.keys(categories).map(c => { 
            return <button 
            key={c}
            onClick={() => sendCategoryFilter(c)}>
                {c} 
            </button>})
    }

    const InputCategory = () => {
            const handleChange = (e : React.KeyboardEvent<HTMLInputElement>) => {
                const input = e.currentTarget.value.trim()
                if(e.key==='Enter' && input) {
                    addCategory(input)
                    e.currentTarget.value = '';
                }
            }
            
            return <input
                type="text"
                id={`add-category`}
                onKeyDown={handleChange}
                autoComplete="off"
            ></input>
        }

    const EditCategories = () => {
        return Object.keys(categories).map(c => { 
            return <button 
                key={c}
                onClick={() => removeCategory(c)}>
                    x {c} 
            </button>})
    }

    return <div>
        Category:
        <button key="edit" onClick={()=> setIsEditing(!isEditing)}> edit </button>
        {isEditing && <div>
            <InputCategory/>
            <EditCategories/>
        </div>}
        {!isEditing && <div>
                <button key="all-categories-button" onClick={() => sendCategoryFilter(null)}> 
                    All 
                </button>
                <Categories/>
            </div>}
    </div>
}