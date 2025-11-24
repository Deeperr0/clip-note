import { useState } from "react";
import type { NoteType } from "../../types/NoteType";
import Note from "../Note";
import type { Settings } from "../../types/Settings";

export default function NotesCollection({
  setNotes,
  collectionName,
  notes,
  settings,
}: {
  setNotes: React.Dispatch<React.SetStateAction<NoteType[]>>;
  collectionName: string;
  notes: NoteType[];
  settings: Settings;
}) {
  const [open, setOpen] = useState(true);

  if (notes.length === 0) return null;

  return (
    <div className="mb-4">
      <button
        className="flex w-full justify-between items-center mb-1"
        onClick={() => setOpen((prev) => !prev)}
      >
        <p className="text-lg font-semibold">
          {collectionName} {`(${notes.length})`}
        </p>

        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            open ? "rotate-0" : "-rotate-90"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <div
        className={`transition-all duration-200 overflow-hidden ${
          open ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          {notes.map((note) => (
            <Note
              key={note.id}
              setNotes={setNotes}
              note={note}
              settings={settings}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
