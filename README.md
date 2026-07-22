# Habbis Pulse

A functional ticketing site for concerts, festivals and club nights — built
with **React 18 + Vite + Tailwind CSS + React Router**. Inspired by the
layout conventions of premium event/ticketing landing page templates
(hero + countdown, event grid, ticket tiers, checkout, confirmation), but
built from scratch as original code with its own visual identity (a
"torn ticket stub" motif used throughout).

Live features:
- Browse events, filter by category, search by name/artist/venue
- Event detail page with lineup and multi-tier ticket selector
- Global cart (React Context + `useReducer`), persisted to `localStorage`
- Slide-over cart drawer with quantity controls
- Checkout with client-side validated form (no real payment processing)
- Order confirmation page rendering ticket "stubs" with a mock scan code
- Countdown timer to the next event
- Responsive nav, newsletter signup, testimonials, FAQ accordion

---

## 1. Project structure

```
habbispulse/
├── index.html                # Vite entry HTML, loads fonts
├── package.json
├── vite.config.js
├── tailwind.config.js        # design tokens: colors, fonts, radii
├── postcss.config.js
├── .eslintrc.cjs
├── src/
│   ├── main.jsx               # mounts <App/> with Router + CartProvider
│   ├── App.jsx                # routes, layout shell, cart drawer toggle
│   ├── index.css              # Tailwind directives + shared component classes
│   ├── data/
│   │   └── events.js          # mock event dataset + helpers (stand-in for an API)
│   ├── context/
│   │   └── CartContext.jsx    # cart state: add/update/remove tickets
│   ├── hooks/
│   │   └── useCountdown.js    # reusable countdown-to-date hook
│   ├── components/            # presentational / reusable pieces
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Countdown.jsx
│   │   ├── EventCard.jsx
│   │   ├── EventFilters.jsx
│   │   ├── TicketSelector.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── TicketStub.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FAQ.jsx
│   │   └── Newsletter.jsx
│   └── pages/                 # one component per route
│       ├── Home.jsx
│       ├── Events.jsx
│       ├── EventDetails.jsx
│       ├── Checkout.jsx
│       └── Confirmation.jsx
└── public/                    # static assets (favicon, etc. — add your own)
```

**Why this structure?**
- `components/` vs `pages/` separates *reusable UI* from *routed screens* —
  a page composes components, a component doesn't know about routing.
- `data/events.js` is the single seam to swap for a real backend: replace
  the exported constants with `fetch()` calls and every component that
  imports from it keeps working unchanged.
- `context/CartContext.jsx` keeps cart logic out of components entirely —
  any component can call `useCart()` to read or mutate the cart.

---

## 2. Setting this up in VS Code

### Prerequisites
- [Node.js](https://nodejs.org) 18+ and npm (comes with Node)
- [VS Code](https://code.visualstudio.com)

### Steps

1. **Unzip the project** and open the folder in VS Code:
   `File → Open Folder…` → select `habbispulse/`

2. **Install recommended extensions** (VS Code will usually prompt you;
   otherwise install manually from the Extensions panel):
   - `ES7+ React/Redux/React-Native snippets` — JSX snippets
   - `Tailwind CSS IntelliSense` — autocomplete + hover previews for
     Tailwind classes (also lints class name typos)
   - `ESLint` — surfaces lint errors inline
   - `Prettier` — optional, for consistent formatting on save

3. **Open a terminal in VS Code** (`` Ctrl+` `` / `` Cmd+` ``) and install
   dependencies:
   ```bash
   npm install
   ```

4. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Vite will print a local URL (typically `http://localhost:5173`). It
   opens automatically and hot-reloads on save.

5. **Build for production** when you're ready to ship:
   ```bash
   npm run build      # outputs static files to dist/
   npm run preview    # serve the production build locally to sanity-check it
   ```

### Suggested `.vscode/settings.json` (optional)
Create `.vscode/settings.json` in the project root for consistent
formatting and Tailwind IntelliSense inside template strings/`className`:
```json
{
  "editor.formatOnSave": true,
  "tailwindCSS.experimental.classRegex": [["className\\s*=\\s*[\"'`]([^\"'`]*)[\"'`]"]]
}
```

---

## 3. Where to make common changes

| I want to…                                   | Edit this file |
|-----------------------------------------------|-----------------|
| Add/edit an event                             | `src/data/events.js` |
| Change colors, fonts, spacing tokens          | `tailwind.config.js` |
| Change the hero headline/copy                 | `src/components/Hero.jsx` |
| Add a new route/page                          | create `src/pages/YourPage.jsx`, register it in `src/App.jsx` |
| Change ticket tier logic / pricing rules      | `src/components/TicketSelector.jsx`, `src/context/CartContext.jsx` |
| Hook up a real payment provider               | `src/pages/Checkout.jsx` (`handleSubmit`) — replace the simulated success with a real API/SDK call |
| Connect to a real events API                  | `src/data/events.js` — replace the static `EVENTS` array with a `fetch`-based loader (consider React Query or SWR for caching) |

---

## 4. Notes on the current implementation

- **No backend.** Events are static data; checkout doesn't move real money.
  This is intentionally a complete, working *front end* you can wire up to
  a real API and payment processor (e.g. Stripe) later.
- **Cart persistence** uses `localStorage`, so a cart survives a page
  refresh but is per-browser, not per-account. Swap in a real auth +
  server-side cart once you have user accounts.
- **Images** are loaded from Unsplash placeholder URLs — replace with your
  own event photography in production, and consider self-hosting or using
  an image CDN for performance.
- **Accessibility**: interactive elements have `aria-label`s where their
  purpose isn't clear from visible text, focus states are visible
  (`:focus-visible` in `index.css`), and the cart drawer is a labeled
  `role="dialog"`.

## 5. Next steps if you take this further

1. Swap the mock dataset for a real API (Node/Express, or a hosted service).
2. Add real authentication (so orders can be tied to an account and viewed
   later on an "My Tickets" page).
3. Integrate a payment processor (Stripe Checkout or Payment Element is the
   most direct fit for the current `Checkout.jsx` form).
4. Replace the mock QR in `TicketStub.jsx` with a real QR code library
   (e.g. `qrcode.react`) encoding a signed ticket token your backend can
   verify at the door.
5. Add automated tests (Vitest + React Testing Library pairs naturally
   with this Vite setup).
