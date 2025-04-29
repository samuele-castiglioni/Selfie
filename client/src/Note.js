import { useState } from "react";

function Note({id, title, content, categories, creationTime, lastModified}) {
    const [note, setNote] = useState({
        id: id,
        title: title, 
        content: content, 
        categories: categories, 
        creationTime: creationTime, 
        lastModified: lastModified
    });

    const handleSave = () => {
        // Send updated note info to backend
    }

    return (
        // Use some library (maybe bootstrap) for nicer visuals
        <div className="Note">
          <input value={note.title} onChange={(e) => setNote({...note, title: e.target.value})}/>
          <input value={note.content} onChange={(e) => setNote({...note, content: e.target.value})}/>
          <button onClick={handleSave()}>Save</button>
        </div>
    );
};