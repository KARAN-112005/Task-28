# React Router Navigation App

A responsive React application demonstrating four routes with `react-router-dom`:
- `/` — Home
- `/dashboard` — Dashboard
- `/login` — Login
- `/signup` — Signup

The UI takes inspiration from the supplied screen recording: a simple top navigation, editorial home page with a featured post and sidebar, and focused authentication forms. It is styled as a polished, responsive demo.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).

## Routing implementation

- `BrowserRouter` wraps the app in `src/main.jsx`.
- `Routes` and `Route` map paths to page components.
- `NavLink` highlights the active navigation item.
- `Link` provides in-app navigation from page content.
- `useNavigate` redirects after successful demo form submission.
- `Navigate` redirects unknown paths to Home.
- `Layout` provides a shared header and footer.

## Demo note

The Login and Signup forms are front-end demonstrations only. They validate required fields and navigate to the Dashboard; no real user account or backend is created.
