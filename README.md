# Digital Bookshelf + API

A full‑stack application for managing a personal book collection. Frontend is React (TypeScript, CRA) and backend is NestJS (TypeScript, TypeORM, SQLite).

## Current Features ✨

- View your library in a responsive 3‑column grid with a modern, cozy coffee‑shop themed UI.
- Add books with: title, author, category, year, description, and external link.
- Upload a cover photo; images are stored in `backend/uploads/` and served at `/uploads/...`.
- Edit and delete books from a dedicated Manage Books flow.
- Book detail page shows title, author, category, year, description, link, and cover.
- Card description is hidden by default and shown in the View modal.
- Header has centered title with quick action buttons: Home, Add Book, Manage Books.
- Search/filter input on the library to find books by title, author, or category.
- API docs via Swagger.

---

## Tech Stack 🛠️

- Frontend: React, TypeScript, React Router, Axios, CSS
- Backend: NestJS, TypeScript, TypeORM, SQLite, Swagger, class‑validator, class‑transformer

---

## Prerequisites 📋

- Node.js 18+ (includes npm)

---

## Quick Start ▶️

Open two terminals: one for the backend and one for the frontend.

1) Backend

```bash
cd backend
npm install
npm run start:dev
```

- Runs on `http://localhost:3000`
- Swagger docs: `http://localhost:3000/api`
- Static file serving for uploads: `http://localhost:3000/uploads/...`

2) Frontend

```bash
cd frontend
npm install
npm start
```

- Runs on `http://localhost:3001`
- CRA proxy forwards API calls to `http://localhost:3000`

> Note: If you add the image upload feature while the backend is running, restart the backend so the new `/books/upload` route and static `/uploads` mount are available.

---

## Using the App 🧭

- Home shows the library immediately with a search pill on top.
- Click Add Book to create a book. You can:
  - Enter Title (required), Author, Category, Year, Description, and Link.
  - Optionally choose a Cover Photo (image/*). The file is uploaded to `/books/upload` and the returned URL is saved on the book.
- Manage Books lets you search for a book, then edit or delete it.
- Book cards show the cover; click View to see the full description in a modal or open the detail page for more info.

---

## Helpful Endpoints (Backend)

- `POST /books` – create a book
- `PATCH /books/:id` – update a book
- `GET /books` – list (supports `?search=`)
- `GET /books/:id` – get one
- `DELETE /books/:id` – remove

---

## Request Bodies (POST/PATCH)

Use JSON body (raw) for creating and updating books.

1) Create a book – POST `/books`

```json
{
  "title": "The Pragmatic Programmer",
  "author": { "name": "Andy Hunt" },
  "category": { "name": "Programming" },
  "year": 1999,
  "description": "Practical tips for software craftsmanship.",
  "link": "https://example.com/pragmatic",
  "image": "/uploads/cover-123.jpg"
}
```

2) Update a book – PATCH `/books/:id`

Send only the fields you want to change. All properties are optional in PATCH.

```json
{
  "title": "The Pragmatic Programmer (20th Anniversary)",
  "year": 2019,
  "author": { "name": "Andrew Hunt" },
  "category": { "name": "Software" },
  "link": "https://example.com/pragmatic-20",
  "image": "/uploads/cover-456.jpg"
}
```

Notes:
- `author` and `category` are objects with a single `name` property. If that name doesn’t exist yet, it will be created automatically.
- `year` is optional and must be an integer between 1000 and 2100.
- `link` is optional; if provided it must be a valid URL including protocol (e.g., `https://...`).
- `image` is optional; typically you upload a file first to `/books/upload` to get a URL, then include that in `image`.

---

## Troubleshooting 🩺

- Cannot POST `/books/upload` — Make sure the backend is restarted after installing deps. Confirm `@nestjs/serve-static` is installed and the server logs show `/uploads` mounted.
- Images don’t show — Ensure the saved `image` field is a path like `/uploads/filename.jpg` and the file exists under `backend/uploads/`.
- CORS issues — The backend allows `http://localhost:3001` by default; keep the frontend port as 3001.

---

## Project Structure 📁

```
activity_3/
  backend/
    src/
      books/ (entities, DTOs, controller, service)
      authors/, categories/
    uploads/ (created on demand)
  frontend/
    src/
      components/, pages/, utils/
      main.css (theme + layout)
```
