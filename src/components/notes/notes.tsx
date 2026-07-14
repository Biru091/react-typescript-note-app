import { useNote } from "../../context/Notecontext"
export function Note() {
    const { notes } = useNote()

    return (
        <div className="notes">
            {notes.map((note) => (
                <div className="note" key={note.id}>
                    <p>{note.title}</p>
                    <p>{note.id}</p>
                </div>
            ))}
          </div>








    )

}