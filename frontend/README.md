# Stockline — Product Tracker (Frontend only)

A React + Vite frontend for a product tracker: add, edit, delete, and search
products (id, name, description, price, quantity). No backend code here —
build that yourself in FastAPI as you learn.

## Run it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. It expects your FastAPI server running at
`http://localhost:8000`.

## API contract this frontend expects

Build these routes in FastAPI:

| Method | Path                    | Body                                                     | Returns                  |
|--------|-------------------------|-----------------------------------------------------------|---------------------------|
| GET    | `/products`             | —                                                         | list of products          |
| GET    | `/products?search=term` | —                                                         | filtered list of products |
| POST   | `/products`             | `{name, description, price, quantity}`                   | created product (with `id`) |
| PUT    | `/products/{id}`        | `{name, description, price, quantity}`                   | updated product           |
| DELETE | `/products/{id}`        | —                                                         | 204 No Content            |

Product shape:

```json
{
  "id": 1,
  "name": "Wireless Mouse",
  "description": "2.4GHz, USB receiver",
  "price": 19.99,
  "quantity": 42
}
```

### CORS

Since the frontend runs on `:5173` and FastAPI on `:8000`, enable CORS in
FastAPI or every request will be blocked by the browser:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## What's in here

- `src/api.js` — every fetch call to the backend lives here. If your route
  names differ, this is the only file you need to touch.
- `src/App.jsx` — page state: loads products, handles search (debounced),
  opens the add/edit form, confirms deletes.
- `src/components/ProductTable.jsx` — the table, with a loading skeleton and
  an empty state.
- `src/components/ProductFormPanel.jsx` — the add/edit modal with basic
  validation (name required, price/quantity must be valid numbers).
- `src/components/ConfirmDialog.jsx` — delete confirmation.

## Notes

- If the FastAPI server isn't running, you'll see a red banner instead of a
  silent failure — check the terminal running `uvicorn`.
- Search calls `GET /products?search=term` on every keystroke (debounced by
  350ms). If you haven't built search filtering in FastAPI yet, this will
  just 404 or return unfiltered results depending on how you wrote the route.
- Quantity badges: 0 = "Out of stock" (red), 1–5 = "N left" (amber), 6+ =
  "N in stock" (teal). Purely a frontend display rule, not from the API.
