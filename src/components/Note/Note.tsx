import { useState } from "react";
import type { NoteType } from "../../types/NoteType";
import { isChromeExtension } from "../../utils/env";
import DeleteIcon from "../icons/DeleteIcon";
import OpenLinkIcon from "../icons/OpenLinkIcon";
import type { Settings } from "../../types/Settings";

export default function Note({
  setNotes,
  note,
  settings,
}: {
  setNotes: React.Dispatch<React.SetStateAction<NoteType[]>>;
  note: NoteType;
  settings: Settings;
}) {
  const [expanded, setExpanded] = useState(false);

  async function deleteNote(id: string) {
    if (settings.confirmDelete) {
      const ok = window.confirm("Delete this note?");
      if (!ok) return;
    }

    setNotes((prev) => {
      const updatedNotes = prev.filter((n) => n.id !== id);

      if (isChromeExtension) {
        chrome.storage.sync.set({ notes: updatedNotes });
      } else {
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
      }

      return updatedNotes;
    });
  }

  return (
    <div className="border border-gray-300 shadow-sm rounded-md my-2 p-2 flex flex-col gap-1">
      <p
        className={
          expanded ? "font-medium text-lg" : "font-medium truncate text-lg"
        }
      >
        {note.text}
      </p>

      <p className="text-gray-600 truncate text-sm">
        <span className="font-medium">Source:</span> {note.pageTitle}
      </p>

      {settings.showDate && (
        <p className="text-sm text-gray-600">{note.createdAt.split("T")[0]}</p>
      )}

      <div
        className="flex gap-4 items-center justify-end pt-1"
        onClick={(e) => e.stopPropagation()}
      >
        <a href={note.url} target="_blank" rel="noreferrer" className="text-lg">
          <OpenLinkIcon />
        </a>

        <button
          onClick={() => deleteNote(note.id)}
          className="cursor-pointer text-lg hover:text-red-700 transition-color duration-200"
        >
          <DeleteIcon />
        </button>
      </div>

      <button
        className="text-blue-500 text-xs self-start mt-1 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setExpanded((prev) => !prev);
        }}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
