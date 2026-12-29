# DishDash

DishDash is a modern recipe discovery web app built with **React**, **Vite**, **Tailwind CSS v4**, and **Zustand**. It connects to a custom backend API (via Axios) so users can discover a featured quick pick, browse cuisines/categories, explore matching meals, and inspect full recipes with ingredients, step-by-step instructions, and embedded cooking videos.

> **Planning a UI/UX revamp?** Read [CONTEXT.md](./CONTEXT.md) first for the complete architecture map, backend API contract, current design tokens, known bugs/gotchas, asset inventory, and a phased revamp checklist.

---

## Features

- **Featured Quick Pick** — Highlights a recommended dish on the homepage with cuisine and diet tags.
- **Browse by Cuisine / Category** — Visual grid of pantry/cuisine categories leading to filtered recipe listings.
- **Detailed Recipe View** — Hero dish image, scrollable ingredient cards (item, quantity, unit), numbered cooking method, and YouTube tutorial embed.
- **Floating Navigation Dock** — Persistent bottom pill navigation with a Home button and current route indicator.
- **Ambient Dark UI** — Stone-950 dark theme with warm amber/emerald radial glow, glassmorphic cards, and `Outfit` display typography.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 (`^19.1.0`) + Vite 6 (`^6.3.5`) |
| Routing | React Router DOM v7 (`HashRouter`) |
| State Management | Zustand v5 (`persist` middleware) |
| HTTP Client | Axios (`withCredentials: true`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| UI Utilities | `react-perfect-scrollbar`, `react-icons` *(installed, not yet used)* |
| Linting | ESLint 9 (`react-hooks`, `react-refresh`) |

---

## Project Structure

```text
DishDash/
├── index.html                        # Entry HTML, title, favicon
├── vite.config.js                    # Vite + React + Tailwind v4 plugin config (base: "/")
├── eslint.config.js                  # ESLint flat config
├── package.json                      # Scripts & dependencies
├── public/
│   └── vite.svg                      # Default Vite asset (unused)
└── src/
    ├── main.jsx                      # App bootstrap wrapped in HashRouter
    ├── App.jsx                       # Layout shell (Warmglow, Navbar, Routes)
    ├── index.css                     # Google Fonts, Tailwind import, custom classes
    ├── api/
    │   └── axiosInstance.jsx         # Shared Axios instance using VITE_BASE_URL
    ├── stateManagement/
    │   └── recipeStore.jsx           # Zustand store with API actions
    ├── assets/
    │   ├── DishDashLogo.png          # Current favicon logo (109 KB)
    │   ├── Logo.png                  # Alternate flame "D" logo (4.7 MB, unused)
    │   └── react.svg                 # Default React asset (unused)
    ├── pages/
    │   ├── Homepage.jsx              # "/" — Brand hero, Quickpick, Categories
    │   ├── CategoryFoodPage.jsx      # "/category/:id" — Meals filtered by cuisine
    │   ├── RecipePage.jsx            # "/recipe/:id" — Full recipe details & video
    │   └── PageNotFound.jsx          # "*" — 404 fallback page
    └── components/
        ├── Warmglow.jsx              # Fixed ambient radial gradient backdrop
        ├── Navbar.jsx                # Fixed bottom floating home/route pill
        ├── Quickpick.jsx             # Featured recommended meal card
        ├── Categories.jsx            # Category grid container & data fetcher
        ├── CategoryList.jsx          # Individual category tile
        ├── CategoryFoodCard.jsx      # Meal card inside CategoryFoodPage
        ├── IngredientCard.jsx        # Ingredient row (name + quantity/unit)
        └── VideoComponent.jsx        # YouTube iframe tutorial embed
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **npm**
- A running **DishDash backend API** (see [Backend API Endpoints](#backend-api-endpoints))

### Installation

```bash
git clone https://github.com/Rajratnam02/DishDash.git
cd DishDash
npm install
```

### Environment Variables

Create a `.env` file in the project root (already listed in `.gitignore`):

```env
VITE_BASE_URL=http://localhost:5000/api
```

Replace the URL with your local or deployed backend base URL. Note that Axios is configured with `withCredentials: true`, so the backend's CORS policy must allow your frontend origin and credentials.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |

---

## Routes

The app uses `HashRouter`, so URLs resolve with a `#` prefix (e.g. `/#/category/Italian`):

| Route | Page | Description |
| --- | --- | --- |
| `/` | `Homepage` | Hero title, featured quick pick, and category grid |
| `/category/:id` | `CategoryFoodPage` | Recipes for the URI-encoded cuisine/category name |
| `/recipe/:id` | `RecipePage` | Recipe detail fetched by `meal.recipeNo` |
| `*` | `PageNotFound` | Fallback 404 screen |

---

## Backend API Endpoints

All requests are sent through `recipeApi` (`src/api/axiosInstance.jsx`) using `VITE_BASE_URL`:

| Method | Path | Used In | Expected Response Field |
| --- | --- | --- | --- |
| `GET` | `/cuisine` | `getCuisine()` | `{ success, message, cuisines }` |
| `GET` | `/quickRecipe` | `quickMeal()` | `{ success, message, recipe }` |
| `GET` | `/cusine/:cuisine` | `mealByCuisine()` | `{ success, message, recipes }` *(note spelling: `cusine`)* |
| `GET` | `/recipe/:recipeNo` | `getRecipe()` | `{ success, message, recipeDetail }` |

For exact payload field names and frontend edge cases, see [CONTEXT.md](./CONTEXT.md).

---

## Known Issues

- **ESLint**: 1 error (unused `axios` import in `src/pages/CategoryFoodPage.jsx`) and 4 `react-hooks/exhaustive-deps` warnings.
- **API path typo**: `mealByCuisine` calls `/cusine/${cuisine}` — keep in sync with the backend before changing.
- **No error/empty UI states**: Failed API calls can leave screens stuck on loading text.
- **Missing `/fallback.jpg`**: Referenced by `RecipePage.jsx` when `meal.image` is absent, but not present in `public/`.
- **Deployment config mismatch**: `vite.config.js` sets `base: "/"` and `package.json` has no `deploy` script or `homepage` field, while `src/main.jsx` still uses `HashRouter`.

See [CONTEXT.md](./CONTEXT.md) for the full technical and UI/UX audit.

---

## Planned Improvements

- Complete UI/UX revamp (design system, typography, skeletons, micro-interactions, responsive polish)
- Search and dietary/cuisine filtering
- Favorites / saved recipes & shopping list
- Interactive ingredient checklist & cooking mode
- Proper error, empty, and retry states
- Accessibility (semantic links/buttons, keyboard navigation, WCAG contrast, `prefers-reduced-motion`)

---

## Author

**Raj Ratnam** — [GitHub](https://github.com/Rajratnam02)
