# Gather &amp; Graze

An editorial cooking blog — considered recipes and technique-led tutorials, built as a
responsive React single-page application.

## Running it locally

Requires Node 20.19+ or 22.12+ (developed on Node 22).

```bash
npm install
npm run dev
```

The dev server prints a local URL, usually <http://localhost:5173>.

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Vite dev server with hot module replacement          |
| `npm run build`     | Type-checks, then builds to `dist/`                  |
| `npm run preview`   | Serves the production build locally                  |
| `npm run lint`      | ESLint across the project                            |
| `npm run typecheck` | TypeScript, no emit                                  |
| `npm test`          | Vitest suite, single run                             |
| `npm run test:watch`| Vitest in watch mode                                 |

## Stack

React 19, TypeScript, Vite 7, Tailwind CSS 4, React Router 7. Vitest and Testing Library
for tests.

## Project structure

```
src/
  data/          All recipe, tutorial and category content
  types.ts       Recipe, Tutorial, Category, Difficulty
  lib/           Filtering, search, formatting, nav and filter definitions
  hooks/         useLocalStorage, useSavedRecipes, usePageTitle
  components/    Header, MobileNavigation, SearchModal, HeroSection, RecipeCard,
                 RecipeGrid, RecipeFilters, TutorialCard, IngredientChecklist,
                 RecipeSteps, NewsletterSection, Footer, and shared primitives
  pages/         Home, Recipes, RecipeDetail, Tutorials, TutorialDetail,
                 About, Contact, Saved, NotFound
```

Content lives in `src/data/` rather than inside components, so the same records feed the
pages, the search index and the filters. Adding a recipe means adding one object to
`src/data/recipes.ts` — no component changes needed.

## Notes on a few decisions

**Photography.** Recipe images are hosted on Unsplash and loaded lazily. `SmartImage`
handles all three states — a shimmer placeholder while loading, a fade-in on success, and
a warm gradient tile carrying the dish name if the image fails. Nothing breaks the layout
when an image cannot be fetched, and the site is fully usable offline.

**Typography.** High-quality system font stacks rather than a webfont CDN: no network
round-trip, no flash of unstyled text, identical rendering offline.

**Saved recipes** are stored in `localStorage` under `gg:saved-recipes`, with no account
or backend. The hook tolerates disabled storage, quota errors and hand-edited values, and
syncs across open tabs. The saved page hides slugs that no longer resolve and tells you
how many were dropped.

**Filters live in the URL** (`/recipes?category=desserts&sort=time`), so a filtered view
can be bookmarked and shared. Unrecognised query values fall back to sensible defaults
rather than producing an empty page.

**The newsletter and contact forms are not wired to a backend.** Both validate properly
and simulate the request, so the loading, success and error states are all reachable.
Replace the simulated `await` in `NewsletterSection.tsx` and `Contact.tsx` with a real
`fetch` when an endpoint exists.

## Accessibility

Semantic landmarks throughout, a skip link, a single consistent `:focus-visible` ring, and
focus trapping with restore in both the mobile drawer and the search dialog. Search
supports arrow-key navigation and `Cmd`/`Ctrl`-K from anywhere. All animation is disabled
under `prefers-reduced-motion`.

## Deployment

`npm run build` emits a static `dist/`. Because this is a client-routed SPA, the host must
serve `index.html` for unknown paths or deep links will 404. `public/_redirects` covers
Netlify; on other hosts configure the equivalent rewrite.
