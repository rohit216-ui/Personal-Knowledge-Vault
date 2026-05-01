import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { NotesContext } from "../context/NotesContext";
import "../styles/favorites.css";

export default function Favorites() {
  const navigate = useNavigate();

  // ✅ USE GLOBAL STATE
  const { notes, toggleFavorite, deleteNote } = useContext(NotesContext);

  // ✅ DERIVED STATE (IMPORTANT)
  const favoriteNotes = notes.filter(note => note.favorite);

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <div>
          <h2 className="favorites-title">⭐ Favorite Notes</h2>
          <p className="favorites-subtitle">
            Your saved notes that you marked as favorites.
          </p>
        </div>

        <button className="back-notes-btn" onClick={() => navigate("/notes")}>
          ← Back to Notes
        </button>
      </div>

      {favoriteNotes.length === 0 ? (
        <div className="favorites-empty">
          <h3>No favorite notes yet 😅</h3>
          <p>Go to Notes and click ☆ Favorite to save your best notes here.</p>

          <button className="go-notes-btn" onClick={() => navigate("/notes")}>
            Go to Notes
          </button>
        </div>
      ) : (
        <div className="favorites-grid">
          {favoriteNotes.map((note) => (
            <div className="fav-card" key={note.id}>
              <div className="fav-top">
                <h3 className="fav-title">{note.title}</h3>
                <span className="fav-badge">FAVORITE</span>
              </div>

              <p className="fav-content">{note.content}</p>

              <div className="fav-actions">
                {/* ✅ USE CONTEXT */}
                <button
                  className="fav-btn"
                  onClick={() => toggleFavorite(note.id)}
                >
                  ⭐ Unfavorite
                </button>

                <button
                  className="fav-btn edit"
                  onClick={() => navigate("/add-note", { state: note })}
                >
                  Edit
                </button>

                <button
                  className="fav-btn delete"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}