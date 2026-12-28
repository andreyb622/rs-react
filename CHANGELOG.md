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
