import { useState, useEffect } from "react";
import { getBooks, createBook, updateBook, deleteBook } from "./api.js";
import Header from "./components/Header.jsx";
import Filters from "./components/Filters.jsx";
import BookForm from "./components/BookForm.jsx";
import BookList from "./components/BookList.jsx";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((e) => setError("Could not load books: " + e.message))
      .finally(() => setLoading(false));
  }, []);

  // add a new book, or save the one being edited
  async function save(book) {
    setError("");
    try {
      if (editing) {
        const updated = await updateBook(editing.id, book);
        setBooks((list) => list.map((b) => (b.id === updated.id ? updated : b)));
        setEditing(null);
      } else {
        const created = await createBook(book);
        setBooks((list) => [...list, created]);
      }
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  // Issue / Return
  async function toggle(book) {
    setError("");
    try {
      const updated = await updateBook(book.id, { isAvailable: !book.isAvailable });
      setBooks((list) => list.map((b) => (b.id === updated.id ? updated : b)));
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(book) {
    if (!window.confirm(`Delete "${book.title}"?`)) return;
    setError("");
    try {
      await deleteBook(book.id);
      setBooks((list) => list.filter((b) => b.id !== book.id));
      if (editing?.id === book.id) setEditing(null);
    } catch (e) {
      setError(e.message);
    }
  }

  const genres = ["All", ...new Set(books.map((b) => b.genre))];
  // if the last book of a genre disappears, show everything again
  const activeGenre = genres.includes(genre) ? genre : "All";
  const shown = books.filter(
    (b) =>
      (activeGenre === "All" || b.genre === activeGenre) &&
      b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <Header available={books.filter((b) => b.isAvailable).length} />
      {error && <p className="error">{error}</p>}
      <BookForm key={editing?.id ?? "new"} editing={editing} onSave={save} onCancel={() => setEditing(null)} />
      <Filters search={search} onSearch={setSearch} genre={activeGenre} genres={genres} onGenre={setGenre} />
      {loading ? (
        <p className="note">Loading…</p>
      ) : (
        <BookList books={shown} onToggle={toggle} onEdit={setEditing} onDelete={remove} />
      )}
    </div>
  );
}
