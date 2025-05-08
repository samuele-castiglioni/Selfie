import React from "react";
import { useNoteStore } from "../store.ts";

export default function FilterByCategory({ sendCategoryFilter } : {sendCategoryFilter : (data : string | null) => void}) {
    const categories = useNoteStore((state) => state.categories)

    const Categories = () => {
        return Object.keys(categories).map(c => { 
            return <button 
            key={c}
            onClick={() => sendCategoryFilter(c)}>
                {c}
            </button>})
    }

    return <div className="flex-column">
        Category:
        <button key="all-categories-button" onClick={() => sendCategoryFilter(null)}> 
            All 
        </button>
        <Categories/>
    </div>
}