# Module 3 Project

This project contains a React/Vite frontend and an Express/MongoDB backend.

## Requirements

- Node.js 20.19+ (Node.js 22 LTS is recommended)
- npm
- A MongoDB connection string for the post-management features

## 1. Configure the backend

Open a terminal in `Backend` and create a local `.env` file based on `.env.example`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Then install dependencies and start the API:

```bash
cd Backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`. Visiting that address returns a JSON status message; it is not a second frontend website.

Useful API checks:

- `http://localhost:5000/`
- `http://localhost:5000/api/health`
- `http://localhost:5000/api/message`

## 2. Configure and start the frontend

Open a second terminal in `Frontend`:

```bash
cd Frontend
npm install
npm run dev
```

Open the frontend URL printed by Vite (normally `http://localhost:5173`). Vite proxies `/api` requests to the backend at port `5000`.

The contact form is optional. To enable it, create `Frontend/.env` with your Web3Forms public access key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Restart Vite after changing environment variables.

## 3. Build check

From the `Frontend` folder, run:

```bash
npm run build
npm run lint
```

## Project routes

- `/` — agency landing page
- `/post/list` — list and search posts
- `/post/create` — create a post
- `/post/update/:id` — edit a post
