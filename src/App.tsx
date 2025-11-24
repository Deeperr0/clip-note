import { useEffect, useMemo, useState } from "react";
import NotesCollection from "./components/NotesCollection";
import type { NoteType } from "./types/NoteType";
import { isChromeExtension } from "./utils/env";
import SettingsIcon from "./components/icons/SettingsIcon";
import Note from "./components/Note";
import type { Settings } from "./types/Settings";
import { DEFAULT_SETTINGS } from "./types/Settings";
import CloseIcon from "./components/icons/CloseIcon";

function App() {
  const [toggleSettings, setToggleSettings] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [notes, setNotes] = useState<NoteType[]>(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  useEffect(() => {
    if (!isChromeExtension) return;

    chrome.storage.sync.get(
      ["notes", "settings"],
      ({
        notes = [],
        settings = DEFAULT_SETTINGS,
      }: {
        notes: NoteType[];
        settings?: Settings;
      }) => {
        setNotes(notes);
        setSettings(settings);
      }
    );
  }, []);

  const filteredNotes = useMemo(
    () =>
      notes.filter((n) =>
        n.text.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [notes, searchTerm]
  );

  function compareDate(date1: string, date2: string) {
    console.log(new Date(date1).getDate());
    return new Date(date1).getDate() - new Date(date2).getDate();
  }

  function updateSettings(partial: Partial<Settings>) {
    setSettings((prev) => {
      const next = { ...prev, ...partial };

      if (isChromeExtension) {
        chrome.storage.sync.set({ settings: next });
      } else {
        localStorage.setItem("settings", JSON.stringify(next));
      }

      return next;
    });
  }

  return (
    <>
      <div className="relative w-96 mx-auto flex flex-col h-[600px] overflow-hidden border border-gray-300">
        {toggleSettings && (
          <div className="absolute inset-0 bg-white/95 z-10 flex flex-col p-4 text-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Settings</h2>
              <button
                onClick={() => setToggleSettings(false)}
                className="text-gray-500 text-xl cursor-pointer"
                aria-label="Close settings"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.confirmDelete}
                  onChange={(e) =>
                    updateSettings({ confirmDelete: e.target.checked })
                  }
                />
                <span>Ask before deleting notes</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showDate}
                  onChange={(e) =>
                    updateSettings({ showDate: e.target.checked })
                  }
                />
                <span>Show note creation date</span>
              </label>
            </div>
          </div>
        )}

        <div className="flex justify-between bg-gray-50 p-4 border-b border-gray-300">
          <h1 className="text-3xl font-extrabold font-dancing-script">
            ClipNote
          </h1>
          <button
            onClick={() => setToggleSettings((prev) => !prev)}
            className="text-xl cursor-pointer"
            aria-label="Open settings"
          >
            <SettingsIcon />
          </button>
        </div>
        <input
          type="text"
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search notes..."
          className="border rounded-md border-gray-300 px-2 py-1 text-sm m-4"
        />
        {searchTerm ? (
          <>
            {filteredNotes.length > 0 ? (
              <>
                <div className="flex-1 overflow-y-auto w-full wrap-normal my-4 px-4 scrollbar-hide">
                  {filteredNotes.map((note) => (
                    <Note
                      key={note.id}
                      setNotes={setNotes}
                      note={note}
                      settings={settings}
                    />
                  ))}
                </div>
              </>
            ) : (
              <></>
            )}
          </>
        ) : notes.length > 0 ? (
          <div className="flex-1 overflow-y-auto w-full wrap-normal my-4 px-4 scrollbar-hide">
            <NotesCollection
              setNotes={setNotes}
              collectionName="Today"
              notes={notes.filter(
                (n) => compareDate(n.createdAt, new Date().toDateString()) == 0
              )}
              settings={settings}
            />
            <NotesCollection
              setNotes={setNotes}
              collectionName="Yesterday"
              notes={notes.filter(
                (n) =>
                  compareDate(n.createdAt, new Date().toDateString()) === -1
              )}
              settings={settings}
            />
            <NotesCollection
              setNotes={setNotes}
              collectionName="This week"
              notes={notes.filter(
                (n) =>
                  compareDate(new Date().toDateString(), n.createdAt) <= 7 &&
                  compareDate(new Date().toDateString(), n.createdAt) > 1
              )}
              settings={settings}
            />
            <NotesCollection
              setNotes={setNotes}
              collectionName="Last week"
              notes={notes.filter(
                (n) =>
                  compareDate(new Date().toDateString(), n.createdAt) <= 14 &&
                  compareDate(new Date().toDateString(), n.createdAt) >= 8
              )}
              settings={settings}
            />
            <NotesCollection
              setNotes={setNotes}
              collectionName="Earlier"
              notes={notes.filter(
                (n) => compareDate(new Date().toDateString(), n.createdAt) > 14
              )}
              settings={settings}
            />
          </div>
        ) : (
          <p className="text-center p-4">No notes yet {":("}</p>
        )}
      </div>
    </>
  );
}

export default App;
