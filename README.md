# Product Listing App — Leegality Assessment

A React-based product catalogue that lets users browse, filter, and paginate through products fetched from the [DummyJSON API](https://dummyjson.com/docs/products).

---

## Features

- **Product Grid** — Responsive card-based grid showing thumbnail, title, price, and rating.
- **Product Detail** — Click any card to navigate to a dedicated detail page with full product info.
- **Category Filter** — Dropdown populated from the API to filter products by category.
- **Price Range Filter** — Min / Max number inputs for client-side price filtering.
- **Brand Filter** — Dynamic checkbox list derived from the current product set.
- **Pagination** — Client-side pagination (8 products per page) with Prev / Next controls.
- **URL-Synced Filters** — All filter and pagination state is stored in URL search params, so links are shareable and the browser back button works as expected.

---

## Tech Stack

| Layer        | Technology                        |
|--------------|------------------------------------|
| Framework    | React (see `package.json` for exact version) |
| Routing      | React Router DOM                   |
| Build Tool   | Vite                                |
| Styling      | Inline styles                       |
| API          | DummyJSON (`dummyjson.com`)         |

---

## Project Structure

```
src/
├── api/
│   └── products.js          # All fetch helpers (products, categories, single product)
├── components/
│   ├── FilterPanel.jsx       # Category, price-range & brand filters
│   ├── Pagination.jsx        # Prev / Next page controls
│   └── ProductCard.jsx       # Individual product card
├── pages/
│   ├── ProductListPage.jsx   # Main listing page (filters + grid + pagination)
│   └── ProductDetailPage.jsx # Single-product detail view
├── App.jsx                   # Router setup
└── main.jsx                  # Vite entry point
```

---

## Getting Started

### Install & Run

```bash
git clone <repo-url>
cd leegality-assessment
npm install
npm run dev
```

The app will be available at **http://localhost:5173** (default Vite port).

---

## Design Decisions & Assumptions

1. **Client-side filtering & pagination** — DummyJSON does not offer native price or brand filter query parameters. The app fetches a larger batch (up to 100 products per category) and performs filtering and pagination in the browser. For a production system with a large catalogue, this would move to server-side filtering instead.

2. **URL as single source of truth** — Filter state lives in `URLSearchParams` rather than component state. This keeps deep-links shareable and means the browser back button naturally returns to the exact filtered/paginated view the user came from, without extra state-saving logic.

3. **Brand list is contextual** — The brand checkbox list is derived from the currently loaded product set (respecting the active category). Changing the category refreshes the available brands.

4. **No external state library** — Given the scope of this app, React's built-in `useState` / `useEffect` are sufficient; a library like Zustand or Redux would be unnecessary overhead here.

5. **Inline styles** — Used for simplicity and speed given the assessment timeframe; in a larger app I'd move to Tailwind CSS or CSS modules for maintainability.

## Improvements With More Time

- Debounce the price range inputs to avoid excessive re-filtering while typing
- Add proper skeleton loading states instead of plain text
- Move to server-side filtering if the API supported it, instead of over-fetching
- Add unit tests for the filtering logic
- Polish the brand filter UI (chips instead of checkboxes) and overall visual design

---

## API Reference

All API calls target `https://dummyjson.com`:

| Function                      | Endpoint                                         |
|-------------------------------|--------------------------------------------------|
| `fetchProducts()`             | `GET /products?limit=&skip=`                     |
| `fetchProductsByCategory(cat)`| `GET /products/category/{cat}?limit=&skip=`      |
| `fetchCategories()`           | `GET /products/categories`                       |
| `fetchProductById(id)`        | `GET /products/{id}`                             |