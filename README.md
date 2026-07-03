# ShoukryNotes Frontend

React frontend for a notes app with authentication, markdown notes, search, filtering, sorting, and pagination.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Redux Toolkit
- TanStack Query
- React Router
- React Hook Form + Yup
- react-hot-toast
- @uiw/react-md-editor

## Prerequisites

- Node.js 18+
- npm
- Running backend API (see the backend project in the same repo)

## Setup

1. Clone the repository and go to the frontend folder:

```bash
git clone https://github.com/AmrShoukry/ShoukryNotes-frontend.git
cd ShoukryNotes-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create your environment file:

```bash
cp .env.example .env
```

4. Set the API URL in `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Use the URL where your backend is running.

5. Start the development server:

```bash
npm run dev
```

6. Open the app in your browser (Vite usually runs on `http://localhost:5173`).

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start development server             |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Environment Variables

| Variable       | Description          | Example                     |
| -------------- | -------------------- | --------------------------- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

## Features

- User registration and login
- Dashboard with note stats
- Notes list with search, filters, sorting, and pagination
- Create, view, edit, and delete notes (with confirmation)
- Markdown editor for note content
- Profile page with image upload and delete
- Light and dark theme

## Project Structure

```
src/
├── components/     Shared UI components
├── hooks/          Custom React hooks
├── lib/            Axios instance
├── pages/          Route pages and layouts
├── providers/      App providers
├── router/         Route definitions and guards
├── schemas/        Yup validation schemas
├── services/       API service functions
├── slices/         Redux slices
├── types/          TypeScript types
└── utils/          Helper utilities
```

## Production Build

```bash
npm run build
```

The output is generated in the `dist` folder. Serve it with any static file host or run:

```bash
npm run preview
```

