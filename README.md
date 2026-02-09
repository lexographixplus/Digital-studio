# LexoGraphix Digital Studio

A web app for creating, publishing, and selling ebooks and audiobooks. This repo contains:

- `frontend`: React + Vite UI
- `backend`: Express API for payments, review tooling, and media tasks

## Requirements

- Node.js 18+
- Appwrite project (Database + Storage + Auth)
- Modem Pay account (test keys)

## Quick Start

1. Configure environment variables

Frontend: copy `frontend/.env.example` to `frontend/.env` and fill values.
Backend: copy `backend/.env.example` to `backend/.env` and fill values.

2. Install dependencies

Frontend:

```
cd frontend
npm install
npm run dev
```

Backend:

```
cd backend
npm install
npm run dev
```

## Appwrite Collections (MVP)

- `books`
- `book_sections`
- `book_versions`
- `listings`
- `orders`
- `entitlements`

Use `status` on `books` for review flow: `draft`, `pending_review`, `approved`, `rejected`.

## Notes

- The UI ships with demo data if Appwrite env vars are missing.
- Payment flow is stubbed for Modem Pay and should be wired with real keys.
