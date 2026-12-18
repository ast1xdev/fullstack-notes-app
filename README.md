# fullstack-notes-app

A small **fullstack app**: REST API with Express, SQLite database and a plain HTML/CSS/JS frontend. No build step.

## Stack
- **Backend:** Node.js, Express
- **Database:** SQLite (`better-sqlite3`)
- **Frontend:** vanilla JavaScript, no framework

## Run it
```bash
npm install
npm start
# open http://localhost:3000
```

Optional environment variables: `PORT` (default `3000`), `DB_FILE` (default `notes.db`).

## API

| Method | Route            | Description        |
| ------ | ---------------- | ------------------ |
| GET    | `/api/notes`     | List all notes     |
| POST   | `/api/notes`     | Create a note      |
| PUT    | `/api/notes/:id` | Update a note      |
| DELETE | `/api/notes/:id` | Delete a note      |

Example:

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","content":"First note"}'
```

## Ideas to extend
- User accounts and login
- Tags and search
- Docker setup

## License
MIT
