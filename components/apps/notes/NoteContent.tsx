"use client"
import { Textarea } from "@/components/ui/textarea"
import React, { useEffect, useState } from "react"
import { TbCheck } from "react-icons/tb"
import { NotesType } from "@/types/apps/notes"

interface ColorType {
  lineColor: string
  disp: string
  id: number
}

interface NoteContentProps {
  note: NotesType | null
  updateNote: (id: number, title: string, color: string) => void
}

const NoteContent: React.FC<NoteContentProps> = ({ note, updateNote }) => {
  const [title, setTitle] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    if (note?.title) setTitle(note.title)
  }, [note])

  const handleTitleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTitle(e.target.value)
    setIsEditing(true)
  }

  const handleColorChange = (color: string) => {
    if (!note) return
    updateNote(note.id, title, color)
  }

  const handleBlur = () => {
    if (!note) return
    setIsEditing(false)
    updateNote(note.id, title, note.color || "primary")
  }

  const colorOptions: ColorType[] = [
    { id: 1, lineColor: "warning", disp: "warning" },
    { id: 2, lineColor: "primary", disp: "primary" },
    { id: 3, lineColor: "error", disp: "error" },
    { id: 4, lineColor: "success", disp: "success" },
    { id: 5, lineColor: "secondary", disp: "secondary" },
  ]

  if (!note) {
    return (
      <div className="w-full py-6 text-center text-2xl text-muted-foreground">
        Select a Note
      </div>
    )
  }

  return (
    <div className="flex grow p-6">
      <div className="w-full">
        <Textarea
          placeholder="Edit Note"
          rows={5}
          value={title}
          onChange={handleTitleChange}
          onBlur={handleBlur}
          className="form-control-textarea w-full p-6"
        />
        <br />
        <h6 className="mb-3 text-base">Change Note Color</h6>
        <div className="flex items-center gap-2">
          {colorOptions.map((color) => (
            <div
              key={color.id}
              onClick={() => handleColorChange(color.disp)}
              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full ${note.color === color.disp ? "border-2 border-black" : ""} bg-${color.disp}`}
            >
              {note.color === color.disp && (
                <TbCheck size={18} className="text-white" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NoteContent
