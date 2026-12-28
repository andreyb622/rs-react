# Decision log — Mini-shop (Task 3)

## 2026-12-28 — Product source and navigation

- **Did:** Created branch `state-management_andreyb622` from `origin/state-management`; `pnpm install`, lint, format, test, build and `verify:harness` pass on the starter. No feature code yet.
- **Options considered:** Products: FakeStore API vs local `products.json` (criteria: loading/error states, tests without network). Navigation: React Router vs TanStack Router vs no router (criteria: what "persists across navigation" requires, what is already known from Task 2). Reading: `docs/router.md`.
- **Decision & justification:**
  - FakeStore API — "compared with a local file it is a real network request: delay, loading and errors, like in a real shop; no need to invent products with prices and images" (student's words, translated).
  - React Router — "it fully covers the task and there will also be browser history" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Justification for Zustand and for the cart item shape (id + quantity), both chosen but not yet justified. What the user sees when the API fails. Network handling in tests.

## 2026-12-28 — State library and cart item shape

- **Did:** Recorded the choices. No feature code yet.
- **Options considered:** Redux Toolkit vs Zustand (criteria: amount of code, selective subscriptions, persistence, store reset in tests, pairing with Task 4). Cart item: id + quantity vs a copy of the product + quantity (criteria: source of title and price, content of `localStorage`, price changes). Reading: `docs/state-management.md`.
- **Decision & justification:**
  - Zustand — "the store here is small, and Zustand solves the task with less code" (student's words, translated).
  - Cart item is id + quantity — "title and price are taken from the loaded product list: find the product by id and multiply the price by the quantity; no data copies, and the price is always current" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** What the cart summary shows after a reload while products are still loading or failed to load. Where the product list lives and how it is loaded.

## 2026-12-28 — Where products live and how they load

- **Did:** Recorded the choice. No feature code yet.
- **Options considered:** A: products in a Zustand store; B: a hook in the layout with local state; C: a router `loader` (criteria: who needs products, refetch on navigation, where loading/error live, testing with a mocked network, what changes in Task 4).
- **Decision & justification:** A — "loading, success and error live in a store action and are tested without rendering components, with a mocked `fetch`" (student's words, translated). `useEffect` in the shared layout calls `loadProducts`; the store holds `products`, `status` (idle, loading, success, error) and `error`. While there are no prices the cart summary shows the item count from saved quantities; instead of the total it shows "calculating…" during the request, or "prices unavailable" with a Retry button after a failure. `loadProducts` returns early when `status` is loading or success, so the second `StrictMode` call sends no request and Retry still works from error.
- **Concepts explained:** `useLoaderData` vs `useRouteLoaderData`; `StrictMode` runs effects twice in development.
- **TODO:** Product type, API function with a response check, products store and its tests.

## 2026-12-28 — Types

- **Did:** At the student's request the assistant wrote `src/types.ts`: `Product` (fields taken from a real `GET /products/1` response), `ProductsStatus`, `CartItem`. Lint, format and `tsc` pass.
- **Options considered:** none new; follows the logged decisions (FakeStore API, status values, cart item = id + quantity).
- **Decision & justification:** Already logged above; no new decision.
- **Concepts explained:** `Product["id"]` as an indexed access type.
- **TODO:** Student explains the types back; then the API function and the products store.

## 2026-12-28 — Product request with a response check

- **Did:** Student wrote `src/api/products.ts` (`fetchProducts` with a `response.ok` check and type guards for product and rating) and moved `Rating` into its own type. Assistant review: lint and `tsc` pass, the function loads 20 products from the real API; `pnpm format` fails on quote style in two files.
- **Options considered:** Check all fields or only the used ones; check every item or only that the data is an array.
- **Decision & justification:** All fields of every item are checked (student, in code). No reason given yet.
- **Concepts explained:** Types are erased after compilation, so external data is checked at runtime.
- **TODO:** Fix formatting; justify the check scope; products store.

## 2026-12-28 — Products store

- **Did:** Student wrote `src/store/productsStore.ts` (`products`, `status`, `error`, `loadProducts` with an early return, `loading` set before `await`, errors caught as `unknown`). Assistant review: lint and format pass; `tsc` fails on a wrong type import path (`../types/product.ts`); the status union repeats `ProductsStatus`.
- **Options considered:** none new; follows the logged store decision.
- **Decision & justification:** Already logged above; no new decision.
- **Concepts explained:** none this step.
- **TODO:** Fix the import, reuse `ProductsStatus`, decide what to test in the store.

## 2026-12-28 — Products store fixes

- **Did:** Student fixed the type import, reused `ProductsStatus` and moved `ProductsState` to `src/types.ts`. Assistant review: lint, `tsc` and tests pass; `pnpm format` fails on quote style in two files.
- **Options considered:** none new.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Fix formatting and the editor's formatter; testing strategy for the store.

## 2026-12-28 — Testing strategy for the products store

- **Did:** Recorded the choice. No tests yet.
- **Options considered:** Mock global `fetch` (`vi.stubGlobal`) vs mock the `api/products` module (`vi.mock`); reset with `setState` in `beforeEach` vs re-importing the module. Reading: Zustand testing guide, Vitest mocking guide.
- **Decision & justification:**
  - Mock `api/products` with `vi.mock` — no reason given yet; justification still owed. (The earlier store decision mentioned a mocked `fetch`.)
  - Reset the store between tests — "the store is one for the whole test file, and without a reset, `success` from the previous test would make `loadProducts` return early" (student's words, translated).
  - Scenarios: successful load, error (`Error` and non-`Error`), no second request while loading or success, retry from error with the message cleared.
- **Concepts explained:** none this step.
- **TODO:** Justify the mock choice; write the store tests; decide how `fetchProducts` and its type guard are tested.

## 2026-12-28 — Why the store tests mock the API module

- **Did:** Recorded the owed justification. No tests yet.
- **Options considered:** Already logged above.
- **Decision & justification:** `vi.mock` of `api/products` — "the store tests check state transitions and only need the request to succeed or fail; with `vi.mock` they do not depend on the URL or the response format, so API changes do not break them" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Write the store tests; test `fetchProducts` and its type guard separately.

## 2026-12-28 — Tests for the products store and request

- **Did:** Added `src/store/productsStore.test.ts` (`vi.mock` of the API module) and `src/api/products.test.ts` (stubbed `fetch`). Assistant review: 13 tests pass, coverage 100%, lint and `tsc` pass; `pnpm format` still fails on `productsStore.ts` and `types.ts`.
- **Options considered:** none new; follows the logged testing decision.
- **Decision & justification:** No new decision.
- **Concepts explained:** `vi.mock`, `mockResolvedValue` / `mockRejectedValue`, the arrange-act-assert shape of a store test.
- **TODO:** Fix formatting; student explains which test fails if `loading` is set after `await`; then the cart store.

## 2026-12-28 — Cart store and persistence

- **Did:** Recorded the choices. No cart code yet.
- **Options considered:** Separate cart store vs cart inside the products store; which actions and what happens at quantity 0; `persist` middleware vs own code, and broken data in `localStorage`. Reading: `docs/state-management.md`, Zustand persist docs.
- **Decision & justification:**
  - Separate store holding `CartItem` — "the user changes the cart and `localStorage` keeps it, while products come from the server, so together they only complicate persisting and reset" (student's words, translated).
  - `addItem(id)` (increments an existing item), `setQuantity(id, quantity)`, `removeItem(id)`; `quantity <= 0` removes the item — "so there are no rows with zero" (student's words, translated).
  - `persist` with a custom `merge` and a type guard — "invalid JSON already leaves an empty cart, but valid JSON of the wrong shape (for example `items: \"abc\"`) would reach the store without a check and could break the interface" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Cart store and its tests; how strict the guard is about quantity values.

## 2026-12-28 — Cart store review

- **Did:** Student moved `isRecord` to `src/utils/isRecord.ts` and wrote `src/store/cartStore.ts` (`persist` with `partialize` and a checked `merge`). Assistant review: lint and `tsc` pass; `pnpm format` fails on three files; no cart tests yet, so coverage is below the thresholds. `setQuantity` accepts a fraction that the guard rejects after a reload, which empties the whole cart.
- **Options considered:** none new; follows the logged cart decisions.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Decide how `setQuantity` treats non-integers; cart tests; fix formatting.

## 2026-12-28 — Non-integer quantity in the cart

- **Did:** Recorded the choice.
- **Options considered:** What `setQuantity` does with a fraction or `NaN`, which the persisted-data guard rejects after a reload.
- **Decision & justification:** The store ignores a non-integer value (including `NaN`) and keeps the previous quantity (student's words, translated). The reason is not stated yet.
- **Concepts explained:** none this step.
- **TODO:** The student has added the check; test it; justification owed.

## 2026-12-28 — Cart tests

- **Did:** Added `src/store/cartStore.test.ts` (actions and restoring from `localStorage`). Assistant review: 22 tests pass, coverage 98%, lint, format and `tsc` pass; no test for a non-integer quantity yet.
- **Options considered:** none new.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Test `2.5` and `NaN`; reason for ignoring non-integers.

## 2026-12-28 — Cart store left as is

- **Did:** No code change. The student closed the cart step without a test for non-integer quantities and without handling duplicate ids in stored data.
- **Options considered:** Add the test and look at duplicate ids, or move on; neither blocks the thresholds.
- **Decision & justification:** Move on (student: leave it if nothing is critical). Declined by student — no reason given for ignoring non-integer quantities; justification still owed.
- **Concepts explained:** none this step.
- **TODO:** Non-integer test and duplicate ids, if time allows; screens of the app.

## 2026-12-28 — Screens and shared layout

- **Did:** Recorded the sketch. No UI code yet.
- **Options considered:** Which screens exist and at which addresses, what stays in the layout across navigation, where the summary, the theme switch and the quantity controls are (task features 3–5).
- **Decision & justification:** `/` product list with an "add to cart" button, `/cart`, `*` not found. A shared sticky header with navigation, cart summary and theme switch stays; only the `Outlet` content changes. The summary shows item count and total and links to `/cart`; quantities are changed and items removed on `/cart` (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Router mode; build the layout and pages.

## 2026-12-28 — React Router mode

- **Did:** Recorded the choice. No UI code yet.
- **Options considered:** Declarative vs data mode (criteria: need for `loader`/`errorElement` when the store loads products, rendering the layout in tests, what can be explained on review). Reading: `docs/router.md`.
- **Decision & justification:** Declarative — "the router only has to show a page for an address; products are loaded by the Zustand store, so data mode loaders and actions would duplicate it" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Router, layout with header, three page stubs, `loadProducts` in a layout `useEffect`.

## 2026-12-28 — UI skeleton review

- **Did:** Added the router, `Layout` with `loadProducts`, product list, cart page, not-found page, `LoadStatus`, `formatPrice`, `getCartTotal` and styles. Assistant review: `tsc`, lint and build pass; `App.test.tsx` fails (no router); `pnpm format` fails on `App.tsx` and `main.tsx`; `getCartTotal` is not used yet. Not checked in a browser by the assistant.
- **Options considered:** none new; follows the logged screen and router decisions.
- **Decision & justification:** No new decision.
- **Concepts explained:** nested layout routes in declarative mode.
- **TODO:** Fix the test and formatting; add-to-cart button, quantity controls, header summary; student explains the store selectors.

## 2026-12-28 — App tests

- **Did:** Replaced the starter smoke test with App tests (`MemoryRouter`, mocked API): error and retry, unknown address, cart page quantities. Assistant review: 24 tests and `tsc` and lint pass; `pnpm format` fails on three files. The add-to-cart button is not written yet.
- **Options considered:** none new.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Add-to-cart button; format; student explains the store selectors.

## 2026-12-28 — Add-to-cart button

- **Did:** Student added the button to `ProductCard` (selects only `addItem`, `aria-label` with the product title). Assistant review: 24 tests, `tsc` and lint pass; `pnpm format` fails on `ProductCard.tsx`; no test for adding from `/` yet.
- **Options considered:** none new.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Test adding to the cart; student explains why the card does not re-render on a click; quantity controls on `/cart`.

## 2026-12-28 — Cart controls on /cart

- **Did:** Student added increase, decrease and remove buttons to `CartRow` and tests for adding from `/` and changing the cart. Assistant review: 27 tests and `tsc` pass, coverage about 94%; one lint warning (too long `describe` in `App.test.tsx`); `pnpm format` fails on three files.
- **Options considered:** Who subscribes to the store, `CartPage` or `CartRow`; what decrease does at quantity 1.
- **Decision & justification:** `CartRow` subscribes to the actions; decrease at 1 removes the item (student, in code; follows the logged `quantity <= 0` rule). No reason given for the subscription place.
- **Concepts explained:** none this step.
- **TODO:** Header summary; format and lint warning.

## 2026-12-28 — Header cart summary

- **Did:** Student added `CartSummary` (item count as the sum of quantities, total or "calculating…" / "prices unavailable" with Retry, link to `/cart`) with tests, and removed the separate "Cart" nav link. Assistant review: `tsc` passes; 29 of 30 tests pass, `App.test.tsx` still clicks a link named "Cart"; `pnpm format` fails on four files; one lint warning.
- **Options considered:** none new; follows the logged summary behaviour.
- **Decision & justification:** Summary as its own component, count as total quantity (student, in code). No reason given.
- **Concepts explained:** none this step.
- **TODO:** Fix the failing test and formatting; then the theme decision.

## 2026-12-28 — Split the long test block

- **Did:** At the student's request the assistant split `describe('App cart')` in `src/App.test.tsx` into `App cart` and `App cart controls`; no test changed. Lint warning is gone.
- **Options considered:** none.
- **Decision & justification:** No design decision.
- **Concepts explained:** none this step.
- **TODO:** Theme decision and the Context vs store rationale.

## 2026-12-28 — Theme via Context, and why the cart is in a store

- **Did:** Recorded the choices. No theme code yet.
- **Options considered:** What the context provides; where the Provider and the switch are; initial value and persistence; how the theme reaches CSS; Context vs store. Reading: `docs/context-api.md`.
- **Decision & justification:**
  - Context provides `theme: 'light' | 'dark'` and `toggleTheme()`, the value wrapped in `useMemo`.
  - `ThemeProvider` wraps the routes in `App.tsx`; the switch is in the `Layout` header next to the summary.
  - Always starts as `light` and is not saved after a reload — "the task requires only the cart to persist" (student's words, translated).
  - A `useEffect` in `ThemeProvider` sets `document.documentElement.dataset.theme`; `:root[data-theme='dark']` overrides the CSS variables. No other direct DOM access.
  - **Context vs store (feature 6):** "The theme changes rarely and the whole app needs it, so Context suits it: it passes the value down without extra dependencies. The cart changes often and different parts of the interface need different pieces of it, while Context re-renders all of its consumers on any value change. A store lets components subscribe only to what they need." (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** `ThemeContext`, the switch, dark variables and tests.

## 2026-12-28 — Theme implementation review

- **Did:** Added `src/theme/` (`ThemeContext`, `useTheme` that throws outside the provider, `ThemeProvider`), `ThemeToggle` in the header, dark CSS variables and tests. Assistant review: 32 tests and `tsc` and lint pass, coverage about 99%; `pnpm format` fails on four files. Not checked in a browser by the assistant.
- **Options considered:** none new; follows the logged theme decisions.
- **Decision & justification:** No new decision.
- **Concepts explained:** none this step.
- **TODO:** Format; student explains the `useMemo`; E2E scope; deploy.

## 2026-12-28 — E2E tests

- **Did:** Added `e2e/fixtures.ts` (stubs FakeStore with `page.route`), `e2e/shop.spec.ts` (add to cart, change quantity, persistence across navigation and reload, theme toggle) and updated the smoke spec. Assistant review: 5 of 5 pass headlessly against the built app (locally they need `NO_PROXY` for `localhost`); `pnpm format` fails on five files.
- **Options considered:** Journeys; real API vs `page.route`; page object vs inline locators; how each test gets an empty cart.
- **Decision & justification:** Stubbed API, inline locators with a shared fixture (student, in code). No reason given; justification still owed.
- **Concepts explained:** none this step.
- **TODO:** Reasons for the E2E choices; format; deploy.

## 2026-12-28 — Why the E2E tests are built this way

- **Did:** Recorded the owed justifications.
- **Options considered:** Already logged above.
- **Decision & justification (student's words, translated):**
  - Stubbed API — "tests should not fail because of someone else's server, and with three known products exact totals like $35.00 can be checked; the price is that the tests will not notice if FakeStore changes its response format".
  - No page object — "there are four scenarios and two screens, and `getByRole` with names already reads clearly; a page object is worth adding when the same locators repeat across many files and become awkward to change".
  - Isolation — "`localStorage` belongs to the browser context, and Playwright creates a new context for every test, like a separate incognito window; it is empty and closed after the test, also in a parallel run".
- **Concepts explained:** none this step.
- **TODO:** Format; deploy.

## 2026-12-28 — Deploy to GitHub Pages

- **Did:** Recorded the choice. Assistant check: the repository already publishes to GitHub Pages after a successful CI run on the branch (`pages.yml` on `main`), under `/rs-react/state-management/`. `BrowserRouter` has no `basename`, and `404.html` is taken only from the routing module, so a direct visit to `/cart` would not open this app.
- **Options considered:** Hosting; how `/cart` opens by a direct link.
- **Decision & justification:** GitHub (student's choice). No reason given yet.
- **Concepts explained:** base path vs router `basename`; why a static host needs a fallback for SPA addresses.
- **TODO:** Add `basename`; decide how direct links work; reason for the hosting choice.

## 2026-12-28 — Router basename for GitHub Pages

- **Did:** At the student's request the assistant added `basename={import.meta.env.BASE_URL}` to `BrowserRouter` and ran `pnpm format:fix`. Checked with a build under `/rs-react/state-management/`: the list and `/cart` open by navigation; lint, `tsc` and 32 tests pass.
- **Options considered:** none new; follows the logged GitHub Pages choice.
- **Decision & justification:** No new decision. Direct links to `/cart` are still not decided.
- **Concepts explained:** none this step.
- **TODO:** Choose how direct links work (workflow on `main`, `HashRouter`, or leave as is).

## 2026-12-28 — Hash routing for direct links

- **Did:** At the student's request the assistant replaced `BrowserRouter` (with `basename`) by `HashRouter` in `src/main.tsx`. Lint, format, `tsc`, 32 unit tests and 5 E2E tests pass; in a headless browser, under the Pages path, `#/cart` opens directly and survives a reload, with no horizontal overflow at 375px.
- **Options considered:** Change `pages.yml` on `main`; `HashRouter`; leave as is.
- **Decision & justification:** `HashRouter` — "GitHub Pages serves only existing files and there is no `/cart` file. The browser does not send anything after `#` to the server, so the server always returns `index.html` and the application picks the page" (student's words, translated).
- **Concepts explained:** none this step.
- **TODO:** Commit, push, check the live site, open the PR.

## 2026-12-28 — Starter comment removed

- **Did:** At the student's request the assistant removed the starter instruction comment from `e2e/example.spec.ts`. Lint and format pass. Not committed.
- **Options considered:** none.
- **Decision & justification:** No design decision.
- **Concepts explained:** none this step.
- **TODO:** Choose a visual style before restyling.

## 2026-12-28 — Visual style

- **Did:** At the student's request the assistant restyled `src/index.css` (spacing, cards, header, focus outline, both themes). No markup change. Checked by screenshots at 1100px and 375px, no horizontal overflow; lint, format, 32 unit and 5 E2E tests pass. Not committed.
- **Options considered:** Calm minimal; shop cards with shadows and badge; high contrast.
- **Decision & justification:** Calm minimal. Declined by student — chose the style but gave no reason. Justification still owed.
- **Concepts explained:** none this step.
- **TODO:** Commit and push; update the PR screenshot.

## 2026-12-28 — Icon theme switch

- **Did:** At the student's request the assistant replaced the text in `ThemeToggle` with inline SVG icons (moon in the light theme, sun in the dark one), keeping the names `Dark theme` / `Light theme` in `aria-label`. Lint, format, `tsc`, 32 unit and 5 E2E tests pass. Not committed.
- **Options considered:** none; the student asked for sun and moon icons.
- **Decision & justification:** Sun and moon SVG icons (student). No reason given.
- **Concepts explained:** an icon-only button needs an accessible name; the SVG is hidden with `aria-hidden`.
- **TODO:** Commit and push; update the PR screenshot.

## 2026-12-28 — Fix of the icon switch import

- **Did:** The first version of the icon switch imported `useTheme` from the removed `ThemeContext.ts`, so `tsc`, the build and two test files failed; the previous entry reported success before that was checked. The assistant restored the import from `ThemeProvider.tsx`; `tsc`, lint, format, 32 unit and 5 E2E tests and the build now pass.
- **Options considered:** none.
- **Decision & justification:** No design decision.
- **Concepts explained:** none this step.
- **TODO:** Commit and push; update the PR screenshot.

## 2026-12-28 — Header redesign

- **Did:** At the student's request the assistant rebuilt the header: inner container aligned with the content, brand mark, pill navigation, cart link with a bag icon, count badge and total, round theme switch; one row at 375px. Changed `Layout.tsx`, `CartSummary.tsx`, `index.css`. Link and button names are unchanged; `tsc`, lint, format, 32 unit and 5 E2E tests and the build pass; checked by screenshots in both themes. The error state of the summary was not screenshotted. Not committed.
- **Options considered:** none new; follows the logged "calm minimal" choice.
- **Decision & justification:** Redesign the header (student). No reason given.
- **Concepts explained:** visually hidden text and `aria-label` keep the accessible name when the visible label is replaced by an icon.
- **TODO:** Commit and push; update the PR screenshot.

## 2026-12-28 — Navigation hover

- **Did:** At the student's request the assistant made the header link's hover and active states visible: an accent tint via `color-mix`, stronger and bold for the current page. Checked by screenshots in both themes; format, 32 unit and 5 E2E tests and the build pass. Not committed.
- **Options considered:** none.
- **Decision & justification:** No design decision beyond the chosen style.
- **Concepts explained:** `color-mix` makes one rule work for both theme colours.
- **TODO:** Commit and push.

## 2026-12-28 — Forest palette and theme animations

- **Did:** At the student's request the assistant switched the colours in `src/index.css` to the forest palette, registered the colour variables with `@property` so they transition between themes, and added an icon animation on switching. CSS only; both animations are off with `prefers-reduced-motion`. Not committed.
- **Options considered:** Keep the current palette; warm paper; forest (screenshots of the last two).
- **Decision & justification:** Forest, CSS-only animations. Declined by student — no reason given. Justification still owed.
- **Concepts explained:** `@property` makes a custom property animatable.
- **TODO:** Commit and push; update the PR screenshot.

## 2026-12-28 — Styles split into a folder

- **Did:** At the student's request the assistant split `src/index.css` into `src/styles/` (`theme`, `base`, `header`, `products`, `cart`, `animations`, joined by `index.css`) and updated the import in `main.tsx`. The rules of the built CSS are identical; lint, format, `tsc`, 32 unit and 5 E2E tests pass. Not committed.
- **Options considered:** none.
- **Decision & justification:** Separate style files by meaning (student). No reason given.
- **Concepts explained:** CSS `@import` is bundled by Vite into one file.
- **TODO:** Commit and push.

## 2026-12-28 — Hover and press effects

- **Did:** At the student's request the assistant added `src/styles/interactions.css`: accent tint on hover, stronger tint and slight scale on press for buttons and header links, underline and opacity for links in the content. CSS only; the scale animation is off with `prefers-reduced-motion`. Not committed.
- **Options considered:** none.
- **Decision & justification:** Add hover and press effects (student). No reason given.
- **Concepts explained:** `:hover` and `:active` pseudo-classes.
- **TODO:** Commit and push.

## 2026-12-28 — One place for hover and press styles

- **Did:** At the student's request the assistant moved every `:hover` and `:active` rule into `src/styles/interactions.css` and merged the repeated ones. Computed styles of the header controls and the add-to-cart button in idle, hover and press states are the same as before; lint, format, 32 unit and 5 E2E tests pass. Not committed.
- **Options considered:** none.
- **Decision & justification:** No duplicated hover rules (student). No reason given.
- **Concepts explained:** selector specificity and order; `:not([aria-current])` keeps the current page tint.
- **TODO:** Commit and push.
