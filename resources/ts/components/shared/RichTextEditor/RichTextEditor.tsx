import type { ReactNode } from "react";
import Placeholder from "@tiptap/extension-placeholder";
import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Color from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";

import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    Strikethrough,
    Heading1,
    Heading2,
    Heading3,
    List,
    ListOrdered,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Quote,
    Link as LinkIcon,
    Undo2,
    Redo2,
    RemoveFormatting,
} from "lucide-react";

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
}

interface ToolbarButtonProps {
    onClick: () => void;
    active?: boolean;
    disabled?: boolean;
    title: string;
    children: ReactNode;
}

function ToolbarButton({
    onClick,
    active = false,
    disabled = false,
    title,
    children,
}: ToolbarButtonProps) {
    return (
        <button
            type="button"
            title={title}
            disabled={disabled}
            onMouseDown={(event) => {
                event.preventDefault();
                onClick();
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition
                ${
                    active
                        ? "bg-[#e3f0f1] text-[#246b78]"
                        : "text-slate-600 hover:bg-slate-100"
                }
                disabled:cursor-not-allowed disabled:opacity-40`}
        >
            {children}
        </button>
    );
}

export default function RichTextEditor({
    value,
    onChange,
    placeholder = "Write your article content here...",
    disabled = false,
}: RichTextEditorProps) {
    const editor = useEditor({
        extensions: [
    StarterKit,
    Underline,
    TextStyle,
    Color,
    TextAlign.configure({
        types: ["heading", "paragraph"],
    }),
    Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        HTMLAttributes: {
            target: "_blank",
            rel: "noopener noreferrer",
            class: "text-[#246b78] underline",
        },
    }),
    Placeholder.configure({
        placeholder,
    }),
],
        content: value || "",
        editable: !disabled,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "tiptap-editor min-h-[280px] px-4 py-3 text-sm text-[#263b4a] focus:outline-none",
            },
        },
    });

    useEffect(() => {
        if (!editor) return;

        const currentContent = editor.getHTML();

        if ((value || "") !== currentContent) {
            editor.commands.setContent(value || "", {
                emitUpdate: false,
            });
        }
    }, [editor, value]);

    useEffect(() => {
        editor?.setEditable(!disabled);
    }, [editor, disabled]);

    if (!editor) return null;

    const setLink = () => {
        const previousUrl = editor.getAttributes("link").href;
        const url = window.prompt("Enter URL:", previousUrl || "");

        if (url === null) return;

        if (url.trim() === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor.chain().focus().extendMarkRange("link").setLink({
            href: url,
        }).run();
    };

    return (
        <div
            className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${
                disabled ? "opacity-70" : ""
            }`}
        >
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 p-2">
                <ToolbarButton
                    title="Bold"
                    active={editor.isActive("bold")}
                    disabled={!editor.isEditable}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <Bold size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Italic"
                    active={editor.isActive("italic")}
                    disabled={!editor.isEditable}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <Italic size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Underline"
                    active={editor.isActive("underline")}
                    disabled={!editor.isEditable}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                >
                    <UnderlineIcon size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Strikethrough"
                    active={editor.isActive("strike")}
                    disabled={!editor.isEditable}
                    onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                    <Strikethrough size={17} />
                </ToolbarButton>

                <div className="mx-1 h-6 border-l border-slate-300" />

                <ToolbarButton
                    title="Heading 1"
                    active={editor.isActive("heading", { level: 1 })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 1 }).run()
                    }
                >
                    <Heading1 size={18} />
                </ToolbarButton>

                <ToolbarButton
                    title="Heading 2"
                    active={editor.isActive("heading", { level: 2 })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 2 }).run()
                    }
                >
                    <Heading2 size={18} />
                </ToolbarButton>

                <ToolbarButton
                    title="Heading 3"
                    active={editor.isActive("heading", { level: 3 })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleHeading({ level: 3 }).run()
                    }
                >
                    <Heading3 size={18} />
                </ToolbarButton>

                <div className="mx-1 h-6 border-l border-slate-300" />

                <ToolbarButton
                    title="Bullet List"
                    active={editor.isActive("bulletList")}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    <List size={18} />
                </ToolbarButton>

                <ToolbarButton
                    title="Numbered List"
                    active={editor.isActive("orderedList")}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                >
                    <ListOrdered size={18} />
                </ToolbarButton>

                <ToolbarButton
                    title="Blockquote"
                    active={editor.isActive("blockquote")}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                    }
                >
                    <Quote size={17} />
                </ToolbarButton>

                <div className="mx-1 h-6 border-l border-slate-300" />

                <ToolbarButton
                    title="Align Left"
                    active={editor.isActive({ textAlign: "left" })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("left").run()
                    }
                >
                    <AlignLeft size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Align Center"
                    active={editor.isActive({ textAlign: "center" })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("center").run()
                    }
                >
                    <AlignCenter size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Align Right"
                    active={editor.isActive({ textAlign: "right" })}
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().setTextAlign("right").run()
                    }
                >
                    <AlignRight size={17} />
                </ToolbarButton>

                <div className="mx-1 h-6 border-l border-slate-300" />

                {/* Text color */}
                <label
                    title="Text Color"
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 ${
                        !editor.isEditable ? "pointer-events-none opacity-40" : ""
                    }`}
                >
                    <span className="relative flex flex-col items-center text-xs font-bold">
                        A
                        <input
                            type="color"
                            disabled={!editor.isEditable}
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                            onChange={(event) =>
                                editor.chain().focus().setColor(event.target.value).run()
                            }
                        />
                        <span className="h-1 w-4 rounded-full bg-[#246b78]" />
                    </span>
                </label>

                <ToolbarButton
                    title="Insert Link"
                    active={editor.isActive("link")}
                    disabled={!editor.isEditable}
                    onClick={setLink}
                >
                    <LinkIcon size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Clear Formatting"
                    disabled={!editor.isEditable}
                    onClick={() =>
                        editor.chain().focus().clearNodes().unsetAllMarks().run()
                    }
                >
                    <RemoveFormatting size={17} />
                </ToolbarButton>

                <div className="mx-1 h-6 border-l border-slate-300" />

                <ToolbarButton
                    title="Undo"
                    disabled={!editor.isEditable || !editor.can().undo()}
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    <Undo2 size={17} />
                </ToolbarButton>

                <ToolbarButton
                    title="Redo"
                    disabled={!editor.isEditable || !editor.can().redo()}
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    <Redo2 size={17} />
                </ToolbarButton>
            </div>

            {/* Editor */}
            <div className="relative">
                <EditorContent editor={editor} />
                
                {editor.storage.characterCount?.characters?.() ?? editor.getText().length} characters
                {editor.getText().length} characters
            </div>

       

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2">
                <p className="text-xs text-slate-400">
                    Use the toolbar to format your article.
                </p>

                <p className="text-xs text-slate-400">
                    {editor.storage.characterCount?.characters?.() ?? editor.getText().length} characters
                </p>
            </div>
        </div>
    );
}