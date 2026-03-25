import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./main.module.css";

const Main = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login";
  }

  const headers = { Authorization: `Bearer ${token}` };

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/note/list/", { headers });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch notes");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAdd = async () => {
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required");
      return;
    }
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/note/create/",
        { title, description },
        { headers }
      );
      setTitle("");
      setDescription("");
      setError("");
      fetchNotes();
    } catch (err) {
      console.error(err);
      setError("Failed to add note");
    }
  };

  const handleUpdate = async () => {
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required");
      return;
    }
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/note/update/${editId}/`,
        { title, description },
        { headers }
      );
      setEditId(null);
      setTitle("");
      setDescription("");
      setError("");
      fetchNotes();
    } catch (err) {
      console.error(err);
      setError("Failed to update note");
    }
  };

  const handleEdit = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setDescription(note.description);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/note/delete/${id}/`, { headers });
      fetchNotes();
    } catch (err) {
      console.error(err);
      setError("Failed to delete note");
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>My Notes</h1>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.form}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {editId ? (
          <button className={styles.button} onClick={handleUpdate}>Update Note</button>
        ) : (
          <button className={styles.button} onClick={handleAdd}>Add Note</button>
        )}
      </div>

      <div className={styles.notesList}>
        {notes.length === 0 && <p>No notes available</p>}
        {notes.map((note) => (
          <div key={note.id} className={styles.noteCard}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
            <div className={styles.noteButtons}>
              <button onClick={() => handleEdit(note)}>Edit</button>
              <button onClick={() => handleDelete(note.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Main;
