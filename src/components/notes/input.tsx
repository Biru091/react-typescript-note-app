import {  useState } from "react";
import { useNote } from "../../context/Notecontext";
export default function NoteForm() {
  const [title, setTitle] = useState("");
  const {addNote}=useNote();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    addNote(title)
    

    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

    

      <button type="submit">Add Note</button>
    </form>
  );
}