import { useState } from "react";

const empty = { title: "", author: "", genre: "", publishedYear: "" };

export default function BookForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(editing || empty);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const year = Number(form.publishedYear);
    if (!form.title.trim() || !form.author.trim() || !form.genre.trim()) {
      return setMessage("Title, author and genre are required.");
    }
    if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
      return setMessage("Enter a valid published year.");
    }
    setMessage("");
    setSaving(true);
    const ok = await onSave({
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim(),
      publishedYear: year,
    });
    setSaving(false);
    if (ok && !editing) setForm(empty);
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h2>{editing ? "Edit book" : "Add book"}</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={change} />
      <input name="author" placeholder="Author" value={form.author} onChange={change} />
      <input name="genre" placeholder="Genre" value={form.genre} onChange={change} />
      <input name="publishedYear" type="number" placeholder="Published year" value={form.publishedYear} onChange={change} />
      {message && <p className="error">{message}</p>}
      <div>
        <button disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Add book"}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
