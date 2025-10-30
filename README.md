## SavvyTech Dashboard

Modern, responsive dashboard built with React + TypeScript + Vite. State is managed with Redux Toolkit and data is served from a lightweight backend implemented with json-server.

### Tech Stack

- React 19 + TypeScript (Vite 7)
- Tailwind CSS 4
- Redux Toolkit + React Redux
- React Router 7
- Axios with Basic Auth interceptor
- Shadcn UI primitives + lucide-react icons
- ESLint

### Project Structure (key folders)

- `src/pages/HomePage` — main page; items table, add/edit modals, empty/error states
- `src/pages/HomePage/components` — `ItemsTable`, `AddItemModal`, `EditItemModal`, `EmptyState`, `ErrorState`
- `src/pages/HomePage/hooks` — `useItems`, `useAddItemModal`, `useEditItemModal`
- `src/redux` — store, items slice, thunks, optional toast middleware
  - `src/redux/items/slice.ts`
  - `src/redux/items/thunk.ts`
- `src/services` — API layer (`itemsServices.ts`)
- `src/constants` — endpoints and base URL (`urlConfig.ts`)
- `src/components/ui` — UI primitives (`card`, `button`, etc.)
- `src/typing` — shared types (`typing/items`)
- `backend` — json-server backend
  - `backend/db.json` — seed data
  - `backend/server.mjs` — custom server (adds `dateCreated` on POST)

### Environment Variables

Create `.env.local` in `project/`:

```
VITE_BASIC_AUTH_USER=<your-username>
VITE_BASIC_AUTH_PASS=<your-password>
# Optional fallback if username/password are not set
# VITE_ENCRYPTED_AUTH_KEY=Basic <base64-encoded-credentials>
```

These are used by the Axios interceptor at request time to compute the `Authorization: Basic ...` header. Do not commit `.env.local`.

### Install

```bash
npm install
```

### Development

Run frontend and backend concurrently:

```bash
npm run start
```

- Frontend (Vite): http://localhost:5173
- Backend (json-server): http://localhost:3000

Individual scripts:

```bash
npm run dev      # frontend only
npm run server   # backend only (json-server via server.mjs)
```

### Backend (json-server)

- Implemented with `json-server` and a custom server at `backend/server.mjs`.
- Endpoints (Base URL: `http://localhost:3000`):
  - GET `/items` — list items
  - POST `/items` — create item (server sets `id` and `dateCreated`)
  - PUT `/items/:id` — update item (preserves `dateCreated`)
  - DELETE `/items/:id` — delete item

Example item shape:

```json
{
  "id": "uuid",
  "title": "Example",
  "subtitle": "Subtitle",
  "dateCreated": "2025-01-01T12:34:56.000Z"
}
```

### Frontend API Layer

- Base URL and endpoints: `src/constants/urlConfig.ts`
- Services: `src/services/itemsServices.ts`
- Redux state: `src/redux/items`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Notable Implementation Details

- Axios interceptor composes Basic Auth from env vars at runtime and merges with existing headers.
- Items CRUD via Redux Toolkit thunks; UI uses controlled modals with page-level state.
- Optional toast middleware can centralize success/error toasts on thunk fulfillment/rejection.
