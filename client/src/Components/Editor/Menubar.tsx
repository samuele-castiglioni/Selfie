import React from 'react'


export default function MenuBar ({editor}) {
    if (!editor) return null

    return (
    <div className="control-group">
        <div className="button-group">
        <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .toggleBold()
                .run()
            }
            className={editor.isActive('bold') ? 'is-active' : ''}
        >
            Bold
        </button>
        <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .toggleItalic()
                .run()
            }
            className={editor.isActive('italic') ? 'is-active' : ''}
        >
            Italic
        </button>
        <button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .toggleStrike()
                .run()
            }
            className={editor.isActive('strike') ? 'is-active' : ''}
        >
            Strike
        </button>
        <button
            onClick={() => editor.chain().focus().toggleCode().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .toggleCode()
                .run()
            }
            className={editor.isActive('code') ? 'is-active' : ''}
        >
            Code
        </button>
        <button onClick={() => editor.chain().focus().unsetAllMarks().run()}>
            Clear marks
        </button>
        <button
            onClick={() => editor.chain().focus().setParagraph().run()}
            className={editor.isActive('paragraph') ? 'is-active' : ''}
        >
            Paragraph
        </button>
        <button
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={editor.isActive('codeBlock') ? 'is-active' : ''}
        >
            Code block
        </button>
        <button
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={editor.isActive('blockquote') ? 'is-active' : ''}
        >
            Blockquote
        </button>
        <button
            onClick={() => editor.chain().focus().undo().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .undo()
                .run()
            }
        >
            Undo
        </button>
        <button
            onClick={() => editor.chain().focus().redo().run()}
            disabled={
            !editor.can()
                .chain()
                .focus()
                .redo()
                .run()
            }
        >
            Redo
        </button>
        </div>
    </div>
    )
}




