# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Environment setup: where Task 2 lives

- **Did:** Created the working branch `routing_andreyb622` from `origin/routing` in the existing clone; Task 1 stays on `functional-components_andreyb622` (tree was clean). Ran `pnpm install` (adds `@playwright/test`).
- **Options considered:** New branch in the same clone vs a separate clone/folder. Criteria: not disturbing Task 1's PR and deploy, working with both projects open at once, the structure expected in "Repository requirements" of the course README.
- **Decision & justification:** New branch in the same clone (student: "in a separate branch"). Declined by student — no reason given. Justification still owed.
- **Concepts explained:** none this step.
- **Skills used:** none.
- **TODO:** Read `docs/TASK.md`, `docs/router.md`, `docs/README.md`; check that lint, tests and build pass on the starter; sketch the route tree and component plan; then the router choice.

## 2026-12-21 — Page sketch and router choice

- **Did:** Student sketched the pages: three (list with pagination, About, 404). Open question left to the student: whether the detail view is a separate page or a part of the list page (it is rendered beside the list via `Outlet`). Compared the two routers through neutral examples of declarative, data and TanStack code; the assistant declined to write a pros/cons list with a verdict and pointed to a criteria table the student fills in. Looked up demand: hh.ru API refused anonymous access, web search gave no vacancy counts; only npm download figures, which differ by source (React Router leads in all of them) and measure usage, not hiring.
- **Options considered:** React Router vs TanStack Router. Criteria: search-params API, nested layout and `Outlet`, data loading and races, learning cost, how well the student can explain the code, pairing with later state/query tasks (named, not steered). Reading: `docs/router.md`, TanStack Router docs.
- **Decision & justification:** React Router — "because it is simpler" (student's words). Thin reason: which criterion "simpler" refers to (API, setup, data loading) is not named, and the criteria table was not shown filled in. Justification can be sharpened later.
- **Concepts explained:** Declarative vs data mode in React Router (routes as JSX vs objects with `loader` and `errorElement`); `validateSearch` in TanStack Router; npm downloads measure usage, not job demand.
- **Skills used:** none.
- **TODO:** Choose declarative vs data mode and justify. Decide whether details are a separate route or a part of the list page. Install `react-router` (tooling only), then the URL schema.

## 2026-12-21 — React Router mode

- **Did:** Installed `react-router` (tooling only, same package for all modes). Explained the three modes, including framework mode (`app/routes.ts`, Vite plugin, optional SSR, `ssr: false` for SPA) and how it relates to the task text (SPA mode required, the task lists data vs declarative, the starter is plain Vite).
- **Options considered:** Declarative vs data vs framework mode. Criteria: where loading/error is handled, request races on fast paging, app size, testability (`MemoryRouter` vs `createMemoryRouter`), what the student can explain, changes to the starter, deploy output. Reading: `docs/router.md`, React Router docs on modes and SPA mode.
- **Decision & justification:** Data mode (`createBrowserRouter` + `RouterProvider`) — "because it has a loader" (student's words). The reason names a feature, not yet a criterion; how a `loader` handles loading, errors and stale requests for this app is still to be worked out in the data-loading decision.
- **Concepts explained:** Framework mode vs the other two; what `ssr: false` means.
- **Skills used:** none.
- **TODO:** Decide whether details are a separate route or part of the list page. Choose the URL schema. Decide data loading, loading/error states and race protection with `loader`.

## 2026-12-21 — URL schema and place of the detail view

- **Did:** Presented the schema options and criteria (shareable link, history, route tree and `Outlet`, what a `loader` receives from `params` vs `request.url`, `?page=1` by default, closing details without losing `page`/`search`). No code yet.
- **Options considered:** A: everything in query (`/?page=2&search=rick&details=5`); B: page and character in the path (`/2/5`) with search in query; mixed forms (`/characters/5?page=2&search=rick`). Reading: `docs/router.md` (URL values, Navigating, `useParams`, `useSearchParams`), route object docs for `loader`.
- **Decision & justification:** Details are a part of the list page (student). URL schema A, all state in query — "because it is simpler" (student's words, given after the first reply). The reason does not yet name a criterion (shareable link, history, route tree, `loader` input) or say what is simpler.
- **Concepts explained:** none this step.
- **Skills used:** none.
- **TODO:** Reconcile schema A with the task text: Feature 4 says the detail view is a route with a param rendered through `Outlet` (the review plan allows "a nested route with a parameter or query parameter"). Draw the route tree for A and say what `Outlet` renders and what the `loader` reads. Then decide data loading, loading/error states and races.

## 2026-12-21 — Route tree and how details are shown

- **Did:** Explained what `Outlet` is (a slot in the parent where the matching child route is rendered; the child is chosen by path, not by query) and the difference between path params and query params. No code yet.
- **Options considered:** Keep all state in the query and show details without a nested route; or put the selected character in the path and keep page and search in the query. Criteria: shareable link, history, route tree, what a `loader` reads, the wording of Feature 4 (route with a param rendered via `Outlet`).
- **Decision & justification:** Student's tree: `/` is the `App` layout (header, `main` with `Outlet`, footer); inside `main` three routes: character list, About, 404; `/` redirects to the list. Details are not a route: if the query contains an id, the list page shows the details of that character. Kept schema A. Justification for showing details without `Outlet` not given yet; the risk against Feature 4 and review question 4 was pointed out.
- **Concepts explained:** `Outlet`, path vs query params, why the route is matched by path.
- **Skills used:** none.
- **TODO:** Where exactly the redirect lives and that the target carries `?page=1`. Name of the query parameter for the selected id. Who reads the id and loads the details. Be ready to explain on review why details are not rendered through `Outlet`. Decide data loading and race protection.

## 2026-12-21 — Redirect from the root

- **Did:** Discussed the root redirect and the `?page=1` requirement. No code yet.
- **Options considered:** `Navigate` component vs a `loader` that returns `redirect(...)`; target with or without `?page=1`; with or without `replace`. Reading: `docs/router.md` (Navigating), `Navigate` and `redirect` docs.
- **Decision & justification:** The redirect lives in a route `loader` and leads to `/characters?page=1` (student). No reason given beyond the choice. Not answered yet: the effect on the Back button, what happens when `/characters` is opened without a query, the name of the query parameter for the selected id, who reads it.
- **Concepts explained:** none this step.
- **Skills used:** none.
- **TODO:** Decide the name of the id query parameter and who reads it; behaviour for an invalid or missing id; what happens with `/characters` without `?page`. Then data loading and race protection.

## 2026-12-21 — Selected character in the URL

- **Did:** Fixed the details contract in the URL. No code yet.
- **Options considered:** Not laid out as options before the student answered. Open criteria: what the user sees at a non-existing id (404 page vs message inside the list), what the address and the Back button do after a redirect, whether the list and the details are loaded by one `loader` or two.
- **Decision & justification:** Query parameter `id`; the details are loaded through a `loader`; a non-existing character leads to the 404 page (student). No reason given. Not answered yet: what `/characters` without `?page` does.
- **Concepts explained:** none this step.
- **Skills used:** none.
- **TODO:** Behaviour for `/characters` without `?page`, `?page=abc`, `?page=999`, and a non-numeric `id`. Who loads the details (the list `loader` or a separate one) and race protection. Compare "redirect to 404" with showing the 404 content at the same address.

## 2026-12-21 — Risk against Feature 4 acknowledged; query added in the loader

- **Did:** Explained the risk: Feature 4 says the detail view is a route with a param rendered through `Outlet`; the student's tree shows details by a condition in the list page. Explained nested `Outlet`s (one in the layout, one inside the list page) with a mail-app example. The assistant stated that the task text expects the detail through `Outlet`, as a fact about the requirement.
- **Options considered:** Keep the tree (one `Outlet`, details by `?id`); make the detail a nested route under the list with page and search kept in the query; defer. Criteria: wording of Feature 4 and review question 4, what a `loader` reads, history, closing details without losing `page`/`search`.
- **Decision & justification:** Student kept the current tree: the `Outlet` shows three pages (list, About, 404); the root redirects to the list; `?page=1` is added inside the `loader` with `replace`. The question of a second `Outlet` for details was not answered; the risk is accepted by the student. No reason given.
- **Concepts explained:** Nested `Outlet`s; a route is matched by path, not by query.
- **Skills used:** none.
- **TODO:** Be ready to defend on review how the detail relates to `Outlet`. Check in the browser what the Back button does after the `loader` redirect. Write the router skeleton.

## 2026-12-21 — Router skeleton

- **Did:** Student wrote the skeleton: `createBrowserRouter` + `RouterProvider`, `MainLayout` (`header` with `NavLink`s, `main` with `Outlet`, `footer`), pages `CharacterListPage`, `AboutPage`, `NotFoundPage` as stubs, routes `/characters`, `/about`, `*`. The index `loader` returns `replace("/characters")`; the list `loader` validates `page` (missing, below 1 or not a number) and returns `replace` to the same path with `?page=1`. Paths were renamed from the first draft to match the plan; an empty `src/api/index.ts` and a needless `async` were fixed. `pnpm lint`, `tsc` and `pnpm build` pass; `App.test.tsx` from the starter fails (it looks for the old heading). Not checked in the browser by the assistant.
- **Options considered:** Not laid out. Open questions put to the student: two chained `replace` hops from `/` vs one hop straight to `/characters?page=1`; what `?page=1.5`, `?page=1e1` and very large numbers do in the check; `NavLink` vs `Link`.
- **Decision & justification:** The index `loader` leads to `/characters` and the list `loader` adds `?page=1` (student: "there is no redirect really, `replace` is used instead"). Both hops use `replace`, so history gets one entry; the double hop was not compared with a single hop to `/characters?page=1`, which differs from the earlier logged target. Menu uses `NavLink`; the student says active state comes via `isActive`, but the committed code does not use it yet and there are no styles.
- **Concepts explained:** `replace()` in a `loader` is still a redirect response, it only replaces the history entry instead of pushing one.
- **Skills used:** none.
- **TODO:** Show the active link (`isActive` in `className`/`style`, or CSS for the `active` class). Page check for non-integers. Check Back after opening `/` by hand. Rewrite or replace the starter test. Then data loading, types and race protection.

## 2026-12-21 — List data in the route `loader`

- **Did:** Student wrote, ahead of the data-loading discussion: `src/types.ts`, `src/api/index.ts` (`getCharacterList(searchParams, signal)`, a `fetch` wrapper that throws on a non-OK response, a type guard `isCharactersResponse` checking `info.count`, `info.pages`, `results`), the list `loader` that passes `request.signal` and returns the API response, and `CharacterListPage` (renders the list, previous/next buttons via `setSearchParams`, current page read from the URL). `pnpm lint` and `tsc` pass; build, tests and the browser were not run by the assistant.
- **Options considered:** `loader` vs `useEffect` in a component; one `loader` for list and details vs two; race protection; empty result vs API error (the API answers HTTP 404 for no search match, a page beyond the last and an unknown id); typing without `any`. These criteria were put to the student in the previous message; the code was written before they were answered.
- **Decision & justification:** The list data is loaded in the route `loader`, with `request.signal` passed to `fetch` and the response checked by a type guard at the boundary (student, in code). No reason given. Justification still owed.
- **Concepts explained:** none this step.
- **Skills used:** none.
- **TODO:** What the user sees for HTTP 404 (empty search, page beyond the last, unknown id) and for a network failure; `useLoaderData() as CharactersResponse` is an assertion, to be defended or replaced; the whole query string is forwarded to the API (the `id` parameter will be too); the guard does not check items in `results`; `prev` is mutated in `setSearchParams`; the page rule is duplicated in the loader and the component; loading indicator; search; details; the active link and the non-integer `page` question are still open.

## 2026-12-22 — Handling API 404 on search

- **Did:** Read the code, no implementation by the assistant. Behaviour found: `getJson` turns every HTTP 404 into `null`, the type guard rejects it and `getCharacterList` throws "Incorrect response format"; no route had an `errorElement`.
- **Options considered:** Empty result inside the list; route error shown by `errorElement`; split list (404 = empty) from details (404 = not found page). Criteria: what the user sees at `?search=zzz` and `?page=999`, whether the search field stays, empty result vs server/network failure, where the response is validated. Reading: `docs/router.md` → error handling, `useRouteError`, `isRouteErrorResponse`.
- **Decision & justification:** Student chose `errorElement`. Declined by student — chose `errorElement` but gave no reason. Justification still owed.
- **Concepts explained:** `errorElement` renders instead of the route when a `loader` throws.
- **Skills used:** none.
- **TODO:** What the `loader`/API throws for 404 vs 500 vs network failure; where `errorElement` is attached and what it shows; how the user fixes the search if the list route is replaced by the error screen; `?page=999`; a test for the error branch.
