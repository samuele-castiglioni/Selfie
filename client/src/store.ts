import { create } from 'zustand';
import { useLocalStorage } from './Hooks/useLocalStorage.ts'
import { datetime, RRule, RRuleSet, rrulestr } from 'rrule'
import type {} from '@mui/x-date-pickers/themeAugmentation';
import {createTheme} from '@mui/material';
import { Dayjs } from 'dayjs';

const theme = createTheme({
  components: {
    MuiDatePicker: {
      defaultProps: {
        displayWeekNumber: true,
      },
    },
    MuiDateCalendar: {
      styleOverrides: {
        root: {
          backgroundColor: '#f0f0f0',
        },
      },
    },
  },
});


export interface Note {
    id : number,
    title : string,
    creationDate : Dayjs,
    lastEdited : Dayjs,
    categories : string[],
    text : string,
    user : number
};

type orderBy = 'title' | 'newest' | 'oldest' | 'longest' | 'shortest'

export interface Notes {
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
    setTitle : (noteId : number, newTitle : string) => void,
    orderNotesList : (criteria : orderBy ) => void
};


export const useNoteStore = create<Notes>((set, get) => ({
    notes : {},
    list : [],
    categories : {},

    addNote : (newNote) => { 
        set((state) => {
            if(state.notes[newNote.id]) return(state);
            const newState = {
                notes : {...state.notes, [newNote.id] : newNote},
                list : [...state.list, newNote.id],
                categories : {...state.categories}
            }

            useLocalStorage('notes').setItem(newState)

            return newState})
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

            const newState = ({
                notes : {...newNotes},
                categories : {...newCategories},
                list : [...newList]
            })
            
            useLocalStorage('notes').setItem(newState)

            return newState;
        });
    },

    addCategory : (category) => {
        set((state) => {
            const trimmed_category = category.trim();
            if(!trimmed_category || Object.keys(state.categories).find((key) => key.toLowerCase() === trimmed_category.toLowerCase()))
                return state;

            const newState = ({
                notes : {...state.notes},
                list : [...state.list],
                categories : {...state.categories, [trimmed_category] : []}
            })

            useLocalStorage('notes').setItem(newState)

            return newState;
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
                    { 
                        ...note, 
                        categories : note.categories.filter((c) => c !== trimmed_category),
                        lastEdited: note.lastEdited ?? (window.timeMachine as Dayjs) // ensure lastEdited is always Dayjs
                    }
                ]));

            const newState = ({
                notes : {...newNotes},
                categories : {...newCategories}
            })
            
            useLocalStorage('notes').setItem(newState)

            return newState;
        })
    },

    updateText(noteId, text) {
        set((state) => {
            const note = state.notes[noteId];
            if (!note) return state;
            const newState = {
                notes: {
                    ...state.notes,
                    [noteId]: {
                        ...note,
                        text: text,
                        lastEdited: window.timeMachine as Dayjs 
                    }
                }
            };

            useLocalStorage('notes').setItem(newState);

            return newState;
        });
    },

    addCategoryToNote(noteId, category) {
        set((state) => {
            if (state.categories[category]?.includes(noteId)) return state; 

            const newCategories = {...state.categories, [category] : [...state.categories[category], noteId]}

            if(state.notes[noteId].categories.includes(category)) return {categories : newCategories}
            
            // useLocalStorage('notes').setItem(newState)

            return {
                notes : {...state.notes, [noteId] : 
                {...state.notes[noteId], categories : [...state.notes[noteId].categories, category]}},
                categories : {...newCategories}
            }
        })
    },

    removeCategoryFromNote(noteId, category) {
        set((state) => {
            if (!state.categories[category].includes(noteId)) return state;
            
            const newNote = {...state.notes[noteId]};
            newNote.categories = newNote.categories.filter((c) => c !== category);

            const newCategory = state.categories[category].filter(id => id !== noteId);

            const newState = {
                notes : {...state.notes, [noteId] : newNote},
                categories : {...state.categories, [category] : newCategory}
            }

            useLocalStorage('notes').setItem(newState)

            return newState;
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

    setTitle(noteId, newTitle) {
        set((state) => {
            const newState = {
                notes : {...state.notes, [noteId] : {...state.notes[noteId], title : newTitle, lastEdited : window.timeMachine as Dayjs}}
            }

            useLocalStorage('notes').setItem(newState)

            return newState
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

export interface Event {
    id: number,
    title: string,
    start: Date,
    end: Date,
    repeat: RRule,
    location: string,
    alarm: {type: string, action: string, trigger: Duration, repeat: number, duration: Duration, },
    activity: boolean,
    user: number
}

export interface Duration {
    weeks: number,
    days: number,
    hours: number,
    minutes: number,
    seconds: number
}

export interface NotificationScheme {
    id: number,
    
}
