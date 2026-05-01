import { useContext } from "react";
import { NotesContext } from "../../context/NotesContext";
import { useNavigate } from "react-router-dom";
import EmptyNotes from "./EmptyNotes";

export default function NoteList() {
  // ✅ Use context functions ONLY (single source of truth)
  const { notes, deleteNote, toggleFavorite } = useContext(NotesContext);
  const navigate = useNavigate();

  return notes.length > 0 ? (
    <div className="notes-grid">
      {notes.map((note) => (
        <div className="note-card" key={note.id}>
          <h4>{note.title}</h4>
          <p>{note.content}</p>

          <div className="note-actions">
            {/* ✅ FAVORITE BUTTON */}
            <button
              className="note-btn"
              onClick={() => toggleFavorite(note.id)}
            >
              {note.favorite ? "⭐ Unfavorite" : "☆ Favorite"}
            </button>

            {/* ✅ EDIT */}
            <button
              className="note-btn"
              onClick={() => navigate("/add-note", { state: note })}
            >
              Edit
            </button>

            {/* ✅ DELETE */}
            <button
              className="note-btn delete"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <EmptyNotes />
  );
}