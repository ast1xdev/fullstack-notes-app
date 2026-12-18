const path = require('node:path');
const express = require('express');
const Database = require('better-sqlite3');

const PORT = process.env.PORT || 3000;
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'notes.db');

const db = new Database(DB_FILE);
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    title      TEXT NOT NULL,
    content    TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// List all notes (newest first)
app.get('/api/notes', (req, res) => {
  res.json(db.prepare('SELECT * FROM notes ORDER BY id DESC').all());
});

// Create a note
app.post('/api/notes', (req, res) => {
  const title = String(req.body.title ?? '').trim();
  const content = String(req.body.content ?? '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });

  const info = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)').run(title, content);
  res.status(201).json(db.prepare('SELECT * FROM notes WHERE id = ?').get(info.lastInsertRowid));
});

// Update a note
app.put('/api/notes/:id', (req, res) => {
  const title = String(req.body.title ?? '').trim();
  const content = String(req.body.content ?? '').trim();
  if (!title) return res.status(400).json({ error: 'title is required' });

  const info = db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ?').run(title, content, req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'not found' });
  res.json(db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id));
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const info = db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'not found' });
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Notes app running on http://localhost:${PORT}`));
