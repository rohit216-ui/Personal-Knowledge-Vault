import { createContext, useEffect, useState } from "react";

export const NotesContext = createContext();

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    const token = localStorage.getItem("token");
    if (!token || token === "null") return;

    try {
      const res = await fetch("http://localhost:8080/api/notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Unauthorized");

      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error("Fetch notes error:", err);
      // ❌ DO NOT clear notes
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // const addNote = async (note) => {
  //   const token = localStorage.getItem("token");
  //   if (!token || token === "null") return;
  //   try {
  //     const res = await fetch("http://localhost:8080/api/notes", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify(note),
  //     });

  //     if (!res.ok) throw new Error("Failed to add note");

  //     // ✅ Fix: Ensure notes are fetched before moving on
  //     await fetchNotes(); 
  //   } catch (err) {
  //     alert("Failed to add note");
  //     console.error(err);
  //   }
  // };

  const addNote = async (note) => {
  const token = localStorage.getItem("token");
  if (!token || token === "null") return;

  try {
    const res = await fetch("http://localhost:8080/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(note),
    });

    if (!res.ok) throw new Error("Add failed");

    const newNote = await res.json();

    setNotes(prev => [...prev, newNote]);

    setTimeout(() => {
      fetchNotes().catch(() => {});
    }, 500);

  } catch (err) {
    console.error(err);
    throw err; // 🔥 important
  }
};

  const deleteNote = async (id) => {
    const token = localStorage.getItem("token");
    if (!token || token === "null") return;

    try {
      const res = await fetch(`http://localhost:8080/api/notes/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete note");

      // ✅ Update UI immediately
      setNotes(prev => prev.filter(note => note.id !== id));

    } catch (err) {
      alert("Failed to delete note");
      console.error(err);
    }
  };

  const updateNote = async (updatedNote) => {
  const token = localStorage.getItem("token");
  if (!token || token === "null") return;

  try {
    const res = await fetch(`http://localhost:8080/api/notes/${updatedNote.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedNote),
    });

    if (!res.ok) throw new Error("Failed to update note");

    const updated = await res.json();

    setNotes(prev =>
      prev.map(note =>
        note.id === updated.id ? updated : note
      )
    );

  } catch (err) {
    console.error(err);
    throw err; // 🔥 important
  }
};

  const toggleFavorite = async (id) => {
    const token = localStorage.getItem("token");
    if (!token || token === "null") return;

    try {
      const res = await fetch(`http://localhost:8080/api/notes/${id}/favorite`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed");

      const updatedNote = await res.json();

      // ✅ Fix: update global notes (not just filtered view)
      setNotes(prev =>
        prev.map(note =>
          note.id === updatedNote.id ? updatedNote : note
        )
      );

    } catch (err) {
      console.error(err);
      alert("Failed to toggle favorite ❌");
    }
  };

  return (
    <NotesContext.Provider 
      value={{ notes, fetchNotes, addNote, deleteNote, updateNote, toggleFavorite }}
    >
      {children}
    </NotesContext.Provider>
  );
}