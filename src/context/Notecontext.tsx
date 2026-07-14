import { createContext, useContext, useState, ReactNode } from "react";

interface Note {
  id: string;
  title: string;
}

interface NoteContextType {
  notes: Note[];
  addNote: (title: string) => void;
}

const NoteContext = createContext<NoteContextType | null>(null);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>([]);

  const addNote = (title: string) => {
    setNotes((prev) => [
      ...prev,
      {
        id: new Date().toLocaleString(),
        title,
      },
    ]);
  };

  return (
    <NoteContext.Provider value={{ notes, addNote }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNote() {
  const context = useContext(NoteContext);

  if (!context) {
    throw new Error("useNote must be used inside NoteProvider");
  }

  return context;
}