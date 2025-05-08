import { create } from 'zustand'; 

export interface Note {
    id : number,
    title : string,
    creationDate : Date,
    lastEdited : Date,
    categories : string[],
    text : string,
};

type orderBy = 'title' | 'newest' | 'oldest' | 'longest' | 'shortest'

interface Notes {
    notes : Record<number, Note>,
    list : number[],
    categories : Record<string, number[]>,
    addNote : (newNote : Note) => void,
    deleteNote : (id : number) => void,
    addCategory : (category : string) => void,
    removeCategory : (category : string) => void,
    updateText : (noteId : number ,text : string) => void,
    addCategoryToNote : (noteId : number, category : string) => void,
    removeCategoryFromNote : (noteId : number, category : string) => void,
    getText : (noteId : number) => string,
    getTitle : (noteId : number) => string,
    updateTitle : (noteId : number, newTitle : string) => void,
    orderNotesList : (criteria : orderBy ) => void
};


export const useNoteStore = create<Notes>((set, get) => ({
    notes : {},
    list : [],
    categories : {
        math : [],
        cat : []
    },

    addNote : (newNote) => { 
        set((state) => ({
            notes : {...state.notes, [newNote.id] : newNote},
            list : [...state.list, newNote.id],
            categories : {...state.categories}
        }))
    },

    deleteNote : (id) => {
        set((state) => {
            if(!state.notes[id]) return(state);

            const {[id] : _, ...newNotes} = state.notes;
            const newList = state.list.filter(i => i !== id);
            const newCategories = Object
                    .fromEntries(Object
                    .entries(state.categories)
                    .map(([category, noteIds]) => [
                        category, noteIds.filter(noteId => noteId !== id)]));

            return ({
                notes : {...newNotes},
                categories : {...newCategories},
                list : [...newList]
            });
        });
    },

    addCategory : (category) => {
        set((state) => {
            const trimmed_category = category.trim();
            if(!trimmed_category || Object.keys(state.categories).find((key) => key.toLowerCase() === trimmed_category.toLowerCase()))
                return state;

            return ({
                notes : {...state.notes},
                list : [...state.list],
                categories : {...state.categories, [trimmed_category] : []}
            })
        })
    },

    removeCategory : (category) => {
        set((state) => {
            const trimmed_category = category.trim();
            if(!category || !Object.keys(state.categories).find(key => key.toLowerCase() === trimmed_category.toLowerCase())) 
                return state


            const { [trimmed_category]: _ , ...newCategories } = state.categories;
            const newNotes = Object
                .fromEntries(Object
                .entries(state.notes)
                .map(([noteId, note]) => [
                    noteId, 
                    { ...note, categories : note.categories.filter((c) => c !== trimmed_category)}]));

            return ({
                notes : {...newNotes},
                categories : {...newCategories}
            });
        })
    },

    updateText : (noteId, text) => {
        set((state) => ({
            notes : {...state.notes, [noteId] : {...state.notes[noteId], text : text, lastEdited : new Date()}}
        }));
    },

    addCategoryToNote(noteId, category) {
        set((state) => {
            if (state.categories[category]?.includes(noteId)) return state;

            return {notes : {...state.notes, [noteId] : 
                {...state.notes[noteId], categories : [...state.notes[noteId].categories, category]}},
            categories : {...state.categories, [category] : [...state.categories[category], noteId]}}
        })
    },

    removeCategoryFromNote(noteId, category) {
        set((state) => {
            if (!state.categories[category].includes(noteId)) return state;
            
            const newNote = {...state.notes[noteId]};
            newNote.categories = newNote.categories.filter((c) => c !== category);

            const newCategory = state.categories[category].filter(id => id !== noteId);

            return {
                notes : {...state.notes, [noteId] : newNote},
                categories : {...state.categories, [category] : newCategory}
            };
        })
    },

    getText(noteId) {
        const state = get();
        return state.notes[noteId]?.text || '';
    },

    getTitle(noteId) {
        const state = get()
        return state.notes[noteId]?.title || ''
    },

    updateTitle(noteId, newTitle) {
        set((state) => {
            return {
                notes : {...state.notes, [noteId] : {...state.notes[noteId], title : newTitle, lastEdited : new Date()}}
            }
        })
    },

    orderNotesList(criteria) {
        set((state) => {
            switch (criteria) {
                case 'title':
                    return {
                        list : [...state.list].sort((a, b) => {
                            const titleA = state.notes[a].title.toLowerCase()
                            const titleB = state.notes[b].title.toLowerCase()
                            if(titleA<titleB) return -1
                            if(titleA>titleB) return 1
                            return 0
                        })
                    }
                case 'newest':
                    return {
                        list : [...state.list].sort((a, b) => {
                            if(a<b) return -1
                            if(a>b) return 1
                            return 0
                        })
                    }
                case 'oldest':
                    return {
                        list : [...state.list].sort((a, b) => {
                            if(a<b) return 1
                            if(a>b) return -1
                            return 0
                        })
                    }
                case 'longest':
                    return {
                        list : [...state.list].sort((a, b) => {
                            const textA = state.notes[a].text.length
                            const textB = state.notes[b].text.length
                            if(textA<textB) return 1
                            if(textA>textB) return -1
                            return 0
                        })
                    }
                case 'shortest':
                    return {
                        list : [...state.list].sort((a, b) => {
                            const textA = state.notes[a].text.length
                            const textB = state.notes[b].text.length
                            if(textA<textB) return -1
                            if(textA>textB) return 1
                            return 0
                        })
                    }
                default:
                    console.error('Criteria for ordering list is wrong')
                    return state
            }
        })
    },
}));
