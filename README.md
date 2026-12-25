# Module 3 Project — repaired setup

This repository contains a React/Vite website and an Express/MongoDB API. The top-level npm workspace is configured so you can run commands from this folder without starting Vite in the wrong directory.

## Requirements

- Node.js 22 LTS (Node.js 20.19+ is also supported by the frontend toolchain)
- npm
- A MongoDB connection string for post-management features

## 1. Install dependencies once

Open a terminal in the folder containing this README and run:

```bash
npm install
```

## 2. Configure MongoDB

Copy `m3-project/Backend/.env.example` to `m3-project/Backend/.env` and replace the sample MongoDB URI with your own connection string. Keep the `.env` file private; it is not included in this ZIP.

The backend uses port `5000` by default.

## 3. Start both servers

Open two VS Code terminals in this top-level project folder.

**Terminal 1 — backend API:**

```bash
npm run dev:backend
```

**Terminal 2 — frontend website:**

```bash
npm run dev
```

Open the Vite URL printed in the terminal, normally **http://localhost:5173**.

The backend at **http://localhost:5000** is an API, not a second website. Opening it returns a JSON status message. The frontend sends `/api` requests through Vite's proxy to the backend.

## Useful checks

- `http://localhost:5000/` — API status in JSON
- `http://localhost:5000/api/health` — API health check
- `http://localhost:5000/api/message` — test endpoint
- `http://localhost:5173/` — actual website

## Frontend routes

- `/` — agency landing page
- `/post/list` — list and search posts
- `/post/create` — create a post
- `/post/update/:id` — edit a post

## Build and lint

From the top-level project folder:

```bash
npm run build
npm run lint
```

The Contact Us form is optional. To enable it, set `VITE_WEB3FORMS_ACCESS_KEY` in `m3-project/Frontend/.env` using your Web3Forms public access key, then restart Vite.
