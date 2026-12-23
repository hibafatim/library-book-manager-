// routes/books.js: the 5 CRUD endpoints
const express = require("express");
const supabase = require("../db");
const { checkBook } = require("../validate");

const router = express.Router();
const FIELDS = ["title", "author", "genre", "publishedYear", "isAvailable"];

// keep only the columns we allow
const pick = (body) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

// an id must be a positive whole number
router.param("id", (req, res, next, id) => {
  if (!/^\d{1,15}$/.test(id)) return res.status(404).json({ message: "Book not found" });
  next();
});

// GET all -> 200
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("books").select("*").order("id");
  if (error) throw error; // Express 5 sends this to the 500 handler in app.js
  res.json(data);
});

// GET one -> 200 or 404
router.get("/:id", async (req, res) => {
  const { data, error } = await supabase.from("books").select("*").eq("id", req.params.id).maybeSingle();
  if (error) throw error;
  if (!data) return res.status(404).json({ message: "Book not found" });
  res.json(data);
});

// POST -> 201 or 400
router.post("/", async (req, res) => {
  const problem = checkBook(req.body);
  if (problem) return res.status(400).json({ message: problem });
  const { data, error } = await supabase.from("books").insert(pick(req.body)).select().single();
  if (error) throw error;
  res.status(201).json(data);
});

// PATCH -> 200, 400 or 404
router.patch("/:id", async (req, res) => {
  const problem = checkBook(req.body, true);
  if (problem) return res.status(400).json({ message: problem });
  const changes = pick(req.body);
  if (Object.keys(changes).length === 0) return res.status(400).json({ message: "Nothing to update" });
  const { data, error } = await supabase.from("books").update(changes).eq("id", req.params.id).select().maybeSingle();
  if (error) throw error;
  if (!data) return res.status(404).json({ message: "Book not found" });
  res.json(data);
});

// DELETE -> 200 or 404
router.delete("/:id", async (req, res) => {
  const { data, error } = await supabase.from("books").delete().eq("id", req.params.id).select().maybeSingle();
  if (error) throw error;
  if (!data) return res.status(404).json({ message: "Book not found" });
  res.json({ message: "Book deleted" });
});

module.exports = router;
