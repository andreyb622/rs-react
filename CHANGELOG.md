# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Environment setup and planning

- **Did:** Created the repository from the rs-react-setup template (all branches), cloned it, created the working branch `functional-components_andreyb622`, installed dependencies with pnpm, confirmed lint, format, tests and build pass on the starter.
- **Options considered:** n/a (tooling only, no design choice).
- **Decision & justification:** n/a — no decision point reached in this step.
- **Concepts explained:** Lifting state up; what `useReducer`, a reducer and `dispatch` are; why a reducer must be pure; why refetch updates the saved item (its own `status`, `weather`, `error`) and not the result block.
- **TODO:** Sketch the component plan; log the remaining decisions (custom-hook boundary, testing strategy, Error Boundary design).

## 2026-12-14 — State tool for the saved-locations collection

- **Did:** Listed the events on the collection: Save, Remove, Refresh start, Refresh success, Refresh error. Three of them target a single item found by `id`; each item owns its own `status`, `weather` and `error`.
- **Options considered:** `useState` vs `useReducer`, weighed against: consistency of add/remove/refetch updates, where the per-item `idle → loading → success/error` logic lives, and how to unit-test the update logic in isolation. Reading: `docs/hooks.md` (`useState`, `useReducer`).
- **Decision & justification:** `useReducer` — "the events are different and the logic is in one place" (student's words). Testability criterion was not mentioned by the student.
- **Concepts explained:** Reducer purity and immutability; reducers are tested as plain functions without rendering.
- **TODO:** Define the action types and reducer tests when implementing; decide where the reducer state lives (parent component).

## 2026-12-14 — Error Boundary design and error handling

- **Did:** Discussed how an Error Boundary works (render-phase errors only; not event handlers or async code) and how a test button can trigger a render error via a state flag.
- **Options considered:** Boundary around the whole app vs one block vs several blocks; fallback content and recovery; what is logged vs shown; test button inside or outside the boundary. Reading: React docs on Error Boundaries, course module `error-boundary`.
- **Decision & justification:** Boundary around the result block only. Request errors (city not found, network failure) go through the item/result `error` state, not the boundary; the boundary is for unexpected render errors. Fallback shows a short non-technical message plus a retry button that resets the boundary; details go to `console.error` in `componentDidCatch`; the test button sits inside the boundary. Student's justification: "request errors go through the error state" and "if the button were outside, it would not be caught". Justification for choosing the result block over the others is still owed (the first reason given conflated request errors with render errors).
- **Concepts explained:** Why async errors are not caught (they happen outside React's render); error propagation up the tree to the nearest boundary; the boundary's own `hasError` state must be reset to leave the fallback.
- **TODO:** Justify the choice of the result block; define how the retry button resets the boundary when implementing.

## 2026-12-14 — Component plan and where state lives

- **Did:** Sketched the component tree: `App` → search block, `ErrorBoundary` (result block + test button), saved-locations block → one item component per location (Refresh, Remove).
- **Options considered:** Which state is shared (lift to parent) vs local to one block; where requests run; who owns the test-button flag. Reading: React docs on lifting state up.
- **Decision & justification:** `App` holds the request state, the result, the saved list (`useReducer`), the city and the units, and runs all requests (search and per-item refetch). The search block receives city, units and their change handlers plus a search handler. The result block is presentational: it receives request state, data and an "add to list" handler. The test button is its own component and owns its throw flag. The item component receives the whole location and passes only its `id` to the remove/refresh handlers. Student's justification for keeping city and units in the parent: "they may be used in other blocks" — no block needing the typed text before submit was named yet; worth re-checking against YAGNI.
- **Concepts explained:** Data flows down through props, actions flow up through handler functions; a child can only call functions its parent passed; presentational components.
- **TODO:** Decide the custom-hook boundary and the testing strategy before implementing those parts; revisit whether city/units must live in the parent.

## 2026-12-14 — API wrapper for fetching weather data

- **Did:** Nothing implemented in this step. `src/api/weatherApi.ts` (geocoding and current-weather fetch functions) was already staged before this entry was written.
- **Options considered:** Not presented before the student chose. The wrapper was not compared with calling `fetch` directly in components or inside a hook. Open criteria: where the request code lives, how the response is typed and validated, how errors and abort are handled. Reading: `docs/hooks.md` (`useEffect`, Custom Hooks).
- **Decision & justification:** Separate API wrapper, so that only the needed data is taken from the API (student's words). The comparison with other options and the validation of external data are still owed.
- **Concepts explained:** none this step.
- **TODO:** Compare the wrapper with the other options. Check the response typing at the boundary (the draft returns `unknown` data as a typed value). Decide how abort is handled (module-level `AbortController`s vs per-request). Tie it to the `useEffect` cleanup decision and the custom-hook boundary.

## 2026-12-15 — Search fetching in `useWeather`: effect, cleanup, loading, errors

- **Did:** Student wrote `useWeather(query)`: the effect depends on `[query]`, each run creates its own `AbortController` and the cleanup calls `abort()`; the `catch` ignores aborted requests and reads the error message; `loading` and `idle` are derived (no query → `idle`, stored result belongs to another query → `loading`) and the hook returns a single `SearchState` type; `App` renders loading, error and `WeatherCard` from it. The API wrapper now takes the unit, parses `weather_code` and the unit symbol, and throws a readable error when the city is not found.
- **Options considered:** Cleanup and stale-response criteria from the effect reading (`docs/hooks.md`, `useEffect`). Loading as a stored status vs derived from the query comparison was not laid out as options before the student chose.
- **Decision & justification:** (1) Loading derived from comparing the stored query with the current one — student: "I needed to follow the status and it was easier for me"; the comparison with storing `loading` via `setState` is still owed. The student asked whether this is how the task wants it: the task only requires a loading indicator and effect-driven `loading → success/error`, not a specific mechanism. (2) A separate hook that holds both the hook's whole state and the search state it passes to the parent — student's words; the reusability and testability criteria were not mentioned. (3) Keep `weather_code` in the data — student: "it is written in TASK.md, not implemented in the UI yet". (4) Units `celsius | fahrenheit` instead of `metric | imperial` — student: "so I get the needed units straight from the API". The conversion to the `SavedLocation` shape (`units`, `tempC`) is not decided yet.
- **Concepts explained:** What a cleanup function is, when React calls it (before the next run of the effect and on unmount), why the `AbortController` lives in the effect scope, `abort()` rejecting the fetch so the `catch` must tell cancellation from a real error, narrowing `unknown` in `catch` with `instanceof Error`, setting state during render vs an event handler.
- **Skills used:** none.
- **TODO:** Remove the leftover `debugger` in `useWeather.ts`. Show the weather code to the user or keep it in the data only. Decide how `Unit` and `Weather.temp` map to `SavedLocation` (`units`, `tempC`). Define `SavedLocation` and the reducer actions; `isSaved` and `handleSave` in `App` are placeholders. Justify the derived `loading` against the stored alternative. Log the testing strategy and the custom-hook boundary for `useLocalStorage`.

## 2026-12-15 — Units, saved-locations code and hook boundary

- **Did:** Student switched `Unit` to `metric | imperial` as in `TASK.md`; the API wrapper now always requests Celsius and no longer takes a unit; `formatTemperature` converts to Fahrenheit when showing. Student also wrote the saved-locations reducer (`add`, `remove`, `refetch`, `fetchSuccess`, `fetchError`), `useLocalStorage` with a validity check (`isSavedLocations`), `SavedLocations` and `SavedLocationItem` (per-item refetch in an effect keyed on `status`).
- **Options considered:** Units: requesting the chosen unit from the API vs always requesting Celsius and converting on display — the two were not compared before the student chose; the double-conversion risk was pointed out. Reading: the `SavedLocation` shape in `docs/TASK.md`.
- **Decision & justification:** (1) Units — student: "did it according to the task". This supersedes the earlier note that units come straight from the API. (2) `useWeather` as a separate hook — student: "so the file does not grow and is more readable". Readability is a reason; reuse and testability, the usual triggers, were not mentioned. Reducer events, the effect-driven refetch and the `isValid` argument of `useLocalStorage` were written without a recorded justification — Unresolved (not student's call yet): not asked this session.
- **Concepts explained:** Why a type guard must check the same field names the type declares; why data that comes from storage is validated at the boundary.
- **Skills used:** none.
- **TODO:** Field names in `isSavedLocations.ts` (`latitude`, `longitude`, `units`) do not match `SavedLocation` (`lat`, `long`, `unit`) — saved items would be dropped on reload. Justify the reducer events and the refetch-by-status design. Error Boundary and test button are still empty. Tests for the reducer, hook, components and the mocked network are not written yet.

## 2026-12-15 — Error Boundary, state of the work at the first PR

- **Did:** Student wrote `ErrorBoundary` (class component, `getDerivedStateFromError`, `console.error` in `componentDidCatch`, "Try again" resets `hasError`) and `ErrorTrigger` (throws on render from a state flag). The boundary wraps `WeatherCard` and the trigger; loading and request errors stay outside it. Lint errors were fixed, files formatted with `pnpm format:fix`, then the work was committed for a first pull request because of the deadline.
- **Options considered:** Boundary placement as in the earlier Error Boundary entry (whole app / one block / several blocks). Reading: React docs on Error Boundaries.
- **Decision & justification:** Boundary around the result block, test button inside it, request errors through the item/result `error` state — consistent with the earlier entry. Justification for the placement (vs the whole app) is still owed by the student.
- **Concepts explained:** Why a retry that only resets the boundary re-renders the same children with the same data; type guards at the storage boundary; lint warnings vs errors in the pre-commit hook.
- **Skills used:** none.
- **TODO (open at the time of the PR):**
  - Testing strategy not decided and tests not written (only the starter test exists); coverage not measured — Unresolved, not reached before the deadline.
  - What "Try again" should do for a real render failure — Unresolved.
  - The test button is visible only after a successful search (it sits inside the result block) — Unresolved, to decide.
  - Reducer events, effect-driven per-item refetch, the `isValid` argument of `useLocalStorage`, and the reason for the separate `useWeather` hook in terms of reuse/testability — justifications owed.
  - Lint warning `no-array-callback-reference` in `isSavedLocations.ts` left as is.
  - The app is not deployed; no live link yet.
