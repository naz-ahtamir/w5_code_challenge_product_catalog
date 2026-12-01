# Dynamic Product Catalog — Cascading Dropdown Filters

A responsive product catalog web application built with **React**, **React Router DOM (Data API)**, and **Tailwind CSS**, featuring URL-synchronized cascading dropdown filters (`Category` → `Sub-Category` → `Brand`), dynamic breadcrumb navigation, and state persistence across browser refreshes.

---

## Table of Contents

- [Features & Requirements](#features--requirements)
- [Tech Stack](#tech-stack)
- [Architecture & Problem-Solving Approach](#architecture--problem-solving-approach)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Screenshots](#screenshots)

---

## Features & Requirements

1. **Initial State**:
   - Only the **Main Category** (`name="category"`) combobox is populated and enabled.
   - **Sub-Category** (`name="subcategory"`) and **Brand** (`name="brand"`) comboboxes start empty and `disabled`.
   - All 8 products are displayed in the catalog grid.
2. **Cascading Behavior**:
   - Selecting a **Main Category** enables and populates **Sub-Category** with matching child items while resetting **Brand** to empty and `disabled`.
   - Selecting a **Sub-Category** enables and populates **Brand** with matching child items.
3. **URL-Based State Persistence**:
   - Filter selections are stored in URL search parameters (`?category=C1&subcategory=S1&brand=B1`).
   - Refreshing the browser preserves all active filters, dropdown options, breadcrumb trail, and filtered product list.
4. **Dynamic Breadcrumb & Product Grid**:
   - Breadcrumb wrapper uses `.product-breadcrumb` and `aria-label="breadcrumb"` and updates dynamically with clickable navigation levels.
   - Product list is wrapped in a semantic `<section>` element and updates immediately on filter changes.
5. **Reset Functionality**:
   - Clicking **Reset Filter** clears all URL parameters and restores the application to its initial state.

---

## Tech Stack

- **React 19** (built-in hooks only; no external state/form libraries)
- **React Router DOM v7** (`createBrowserRouter`, `RouterProvider`, `loader`, `useLoaderData`, `useSearchParams`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite**

---

## Architecture & Problem-Solving Approach

### Step 1: Centralized Data & Lookup Maps
The catalog dataset (`categories`, `subCategories`, `brands`, `products`) is stored in `src/data/catalogData.js`. Inside the loader, `Map` lookups enrich each product with its `brandName`, `subCategoryId`, `subCategoryName`, `categoryId`, and `categoryName` in $O(1)$ time.

### Step 2: URL as the Single Source of Truth (`catalogLoader`)
Instead of duplicating filter state in `useState`, the application uses React Router's Data API (`createBrowserRouter` + `loader` in `src/loaders/catalogLoader.js`):
1. Whenever the URL changes (via `useSearchParams` or a page refresh), React Router automatically executes `catalogLoader({ request })`.
2. The loader parses `category`, `subcategory`, and `brand` from `request.url`.
3. Parent-child relationships are validated top-down so invalid or mismatched URL parameters (e.g., a `subcategory` that does not belong to the selected `category`) are safely ignored.
4. The loader returns only the valid `subCategories`, `brands`, `products`, and resolved `filters` object to `CatalogPage`.

### Step 3: Modular UI Components
- `FilterBar`: Renders the three `<select>` elements (`name="category"`, `name="subcategory"`, `name="brand"`) and the **Reset Filter** button.
- `Breadcrumb`: Renders `<nav aria-label="breadcrumb" className="product-breadcrumb ...">` with clickable hierarchy levels.
- `ProductGrid`: Renders the semantic `<section>` wrapping the responsive product grid and empty-state feedback.

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── components/
    │   ├── Breadcrumb.jsx
    │   ├── FilterBar.jsx
    │   └── ProductGrid.jsx
    ├── data/
    │   └── catalogData.js
    ├── loaders/
    │   └── catalogLoader.js
    ├── pages/
    │   └── CatalogPage.jsx
    ├── index.css
    ├── main.jsx
    └── router.jsx
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## Screenshots

### 1. Initial State
Only **Main Category** is populated and enabled; **Sub-Category** and **Brand** are empty and disabled, and all 8 products are displayed.

![Initial State](./docs/screenshots/01-initial-state.png)

### 2. Cascading Dropdowns in Action (`Electronics` → `Laptop`)
Selecting **Main Category** populates and enables **Sub-Category**, and selecting **Sub-Category** populates and enables **Brand**, while updating the breadcrumb and product list.

![Cascading Dropdowns in Action](./docs/screenshots/02-cascading-filters.png)

### 3. Persisted State After Browser Refresh (`?category=C1&subcategory=S1&brand=B1`)
URL search parameters synchronize with React Router's `loader`, preserving all selected filters, breadcrumb hierarchy, and filtered products across page reloads.

![Persisted State After Refresh](./docs/screenshots/03-persisted-after-refresh.png)
