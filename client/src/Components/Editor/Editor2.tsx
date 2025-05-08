import { EditorContent, Extension, useEditor } from "@tiptap/react";
import { useNoteStore } from "../../store.ts";
import StarterKit from "@tiptap/starter-kit";
import MenuBar from "./Menubar.tsx";
import { useEffect, useRef } from "react";
import React from "react";
import { Markdown } from 'tiptap-markdown'
import Link from '@tiptap/extension-link';

export default function Editor({ noteId, editable }) {
    const getTitle = useNoteStore((state) => state.getTitle)
    const getText = useNoteStore((state) => state.getText)
    
    const updateTitle = useNoteStore((state) => state.updateTitle)
    const updateText = useNoteStore((state) => state.updateText)

    const inputRef = useRef<HTMLInputElement | null>(null)

    const customMove = Extension.create({
        addKeyboardShortcuts() {
            return {
                'ArrowUp' : ({editor}) => {
                    const cursorPosition = editor.state.selection.$anchor.pos
                    const firstChild = editor.state.doc.firstChild

                    if(!firstChild || cursorPosition>=firstChild.nodeSize) 
                        return false
                    if(editor.view.endOfTextblock("up"))
                        inputRef.current?.focus()
                    return true
                }
            }
        }
    })

    const editor = useEditor({
        extensions : [StarterKit, customMove, Link.configure({

            openOnClick: true,
            HTMLAttributes: {
              target: '_blank',
              rel: 'noopener noreferrer',
            },
          }),
            Markdown.configure({
            html: true,                  // Allow HTML input/output
            tightLists: true,            // No <p> inside <li> in markdown output
            tightListClass: 'tight',     // Add class to <ul> allowing you to remove <p> margins when tight
            bulletListMarker: '-',       // <li> prefix in markdown output
            linkify: true,              // Create links from "https://..." text
            breaks: true,               // New lines (\n) in markdown input are converted to <br>
            transformPastedText: true,  // Allow to paste markdown text in the editor
            transformCopiedText: true,  // Copied text is transformed to markdown    
        })],
        content: getText(noteId),
        onUpdate: ({ editor }) => {
            updateText(noteId, editor.getHTML());
        },
        editable : editable
    })

    useEffect(() => {
        if(getTitle(noteId) === '') inputRef.current?.focus()
        if(editor && editor.getHTML() !== getText(noteId))
            editor.commands.setContent(getText(noteId))
    }, [editor, noteId, getText, getTitle])

    const handleInputMove = (e : React.KeyboardEvent) => {
        if(!inputRef.current || !editor) return
        if(e.key === 'ArrowDown') 
            return editor.commands.focus(inputRef.current.selectionStart)

        if(e.key !== 'Enter') return null
        if(inputRef.current.selectionStart === inputRef.current.value.length)
            return editor.commands.focus(inputRef.current.selectionStart)
        inputRef.current.selectionStart = inputRef.current.value.length
    }

    const truncate = (string : string, max : number, suffix : any) => {
        if (string.length < max) return string;
        
        const lastSpaceIndex = string.substring(0, max - suffix.length).lastIndexOf(' ');
    
        return `${string.substring(0, lastSpaceIndex)}${suffix}`
    };

    
    if(editable) return (
        <div>
            <MenuBar editor={editor} />
            <input
                id="title-input"
                value={getTitle(noteId)}
                onChange={(e) => {updateTitle(noteId, e.target.value)}}
                className="editor-title"
                placeholder="New note"
                autoComplete="off"
                ref={inputRef}
                onKeyDown={handleInputMove}
            />
            <EditorContent editor={editor} />
        </div>
        )


    return (
        <div>
            {/*editor && truncate(editor.state.doc.textContent, 200, '...')*/}
            {editor && getText(noteId)}
            ...
        </div>
        ) 
}