# PROJECT ASCENSION OS Architecture Review

## Source of Truth

Development follows the approved Architecture Specification and UI/UX Specification:

- Offline-first modular monolith
- IndexedDB as the primary runtime database
- Typed domain boundaries
- Event-driven derived systems
- Responsive application shell
- Configurable dashboard widgets
- Explicit separation between observed, calculated, and AI-generated data

## Architectural Risks

### IndexedDB schema evolution

Ten years of local data requires forward-only migrations, stable identifiers, and migration tests. Database versions must never silently discard records. Large transformations should be resumable and tracked separately from the schema upgrade transaction.

### Derived-data consistency

XP, achievements, analytics, recommendations, and predictions will consume the same domain events. Each consumer requires an idempotency key and independent checkpoint so replay cannot duplicate outcomes.

### Dashboard query amplification

A configurable dashboard can trigger many independent reads. Widgets must consume prepared summaries or narrow indexed queries instead of scanning raw time-series tables.

### PWA update safety

A new service worker can be incompatible with an open database session. Updates must be user-visible, activate deliberately, and preserve drafts before reload.

### Browser storage limits

Progress photos and exercise media can exhaust origin quotas. Structured records, downloadable catalog media, and private user media need separate lifecycle and eviction policies.

### State ownership

Zustand is appropriate for transient interaction state. Persistent domain state belongs in IndexedDB and must be observed through repositories or live queries. Duplicating persistent records in Zustand would create conflicting sources of truth.

### AI and prediction trust

AI output and forecasts must retain provenance, confidence, freshness, and user consent. Neither system may directly mutate authoritative records without an explicit confirmation step.

## Scalability Concerns

- Partition time-series queries with `dayKey`, `monthKey`, and compound indexes.
- Keep high-volume event and activity tables append-oriented.
- Move analytics, exports, image processing, and predictions into workers.
- Virtualize long histories and paginate all unbounded collections.
- Store chart-ready aggregates separately and rebuild them deterministically.
- Use content hashes to deduplicate media.
- Add storage monitoring, encrypted export, integrity checks, and backup reminders.
- Keep route modules lazy-loadable to control initial bundle size.

## Missing Supporting Dependencies

The approved stack benefits from a small set of focused additions:

- `lucide-react` for consistent accessible interface icons.
- `dexie-react-hooks` for reactive IndexedDB reads.
- `@tailwindcss/vite` for Tailwind CSS integration with Vite.
- `@vitejs/plugin-react` for React compilation and Fast Refresh.
- `vite-plugin-pwa` for Workbox-backed PWA generation and update handling.
- `vitest`, Testing Library, and `fake-indexeddb` for deterministic unit and database tests.
- ESLint with TypeScript and React rules for automated quality controls.

React Hook Form, Comlink, Playwright, and media-processing dependencies are deferred until a version requires their runtime behavior.

## Version 1 Improvements

- Use an explicit `platform` layer for database, theme, commands, and notifications.
- Seed only legitimate onboarding records, never fabricated health history.
- Persist user preferences in IndexedDB while keeping shell state in Zustand.
- Introduce a typed widget registry before user-defined layouts are enabled.
- Install PWA updates through a visible update prompt.
- Provide per-widget empty, loading, and failure isolation.
- Establish design tokens as CSS variables so dark and glass themes share semantics.

