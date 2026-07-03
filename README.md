# LånSmart – Loan Comparison Frontend (Case Study)

A fictional loan comparison / brokerage platform built as a **frontend architecture case study**.
It is **not** a clone of any real company and contains **no real financial APIs, credit checks, or
BankID integration** — everything is mocked. The goal is to demonstrate scalable architecture,
complex form flows, typed data models, accessibility, testing, state management, performance
awareness, and senior-level trade-off reasoning.

> ⚠️ This is a demo. No real lenders, credit checks, financial advice, or BankID signing are
> involved. All lenders and offers are invented.

---

## 1. Project purpose

Simulate a realistic loan comparison journey end to end:

1. Learn about the service on a landing page (with a live loan calculator).
2. Complete a multi-step loan application with validation and eligibility rules.
3. Submit to a mocked backend and watch status on a dashboard ("Mina sidor").
4. Compare offers from several mocked lenders; sort and filter them.
5. Select an offer and complete a **mocked** BankID signing flow (loading / QR / timeout / error /
   success states).
6. Reach a confirmation screen with a legal reminder.

## 2. Tech stack

- **Vue 3** + **Composition API** + `<script setup>`
- **TypeScript** (strict)
- **Vite** for dev/build
- **Vue Router** with route-level lazy loading
- **Pinia** for state management
- **vue-i18n** for internationalisation (English default)
- **Vitest** + **@testing-library/vue** for unit/component tests
- **Playwright** for one end-to-end flow
- **ESLint** + **Prettier**

## 3. Architecture decisions

- **Domain/feature-first structure.** Code is grouped by feature (`loan-application`,
  `offer-comparison`, `dashboard`, `bankid-signing`, `loan-calculator`, `landing`, `confirmation`)
  rather than by technical type. Each feature owns its pages, components, composables and store.
- **Thin UI, fat domain.** Business rules (loan math, validation, offer generation, status
  transitions) live in pure functions/composables/services, not in components. Components mostly
  bind data and render.
- **A small internal design system.** Reusable, domain-agnostic primitives (`AppButton`, `AppInput`,
  `AppCurrencyInput`, `AppModal`, …) plus design tokens. Feature components compose these.
- **A mocked API seam.** All async data goes through `src/shared/api/*`. Swapping mocks for a real
  backend is a localised change; stores and UI don't know the data is fake.
- **State machine for application status.** Allowed transitions are encoded as data and enforced,
  preventing illegal jumps and making the flow explicit and testable.

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the deeper rationale.

## 4. Folder structure

```
src/
  app/                     # router + app-wide config
  design-system/
    components/             # AppButton, AppInput, AppModal, … (+ barrel index)
    tokens/                 # tokens.css (spacing, type, colors, focus, status)
  features/
    landing/                # LandingPage, NotFoundPage
    loan-application/       # multi-step form: steps/, store/, page
    dashboard/              # status + timeline + next action
    offer-comparison/       # OfferCard, controls, store, page
    bankid-signing/         # mocked signing composable + page
    loan-calculator/        # calculator composable + widget
    confirmation/           # final confirmation page
  i18n/                     # vue-i18n plugin setup + locale files
    index.ts                # plugin config + exported `t` for non-component code
    format.ts               # i18n-aware formatting helpers (singular/plural)
    locales/en.json         # English translation bundle (domain-organised)
  shared/
    api/                    # mocked services (loan, bankid) + transport
    composables/            # cross-feature composables (useFieldId, …)
    layouts/                # DefaultLayout, header, footer
    types/                  # domain types (loan, offer, bankid)
    utils/                  # currency, loan-math, offer-utils, status, labels
    validation/             # validators + application schema
  mocks/                    # lenders.ts, offers.ts, application.ts
tests/                      # vitest unit + component tests
e2e/                        # playwright end-to-end test
```

## 5. State management approach

Two focused Pinia stores, using the setup-store (composition) style:

- **`application` store** — owns the draft, current step, submission lifecycle and status. It
  delegates every status change to the state-machine helper.
- **`offers` store** — owns the offers result set, the user's sort/filter preferences (derived via
  `computed`), and the selected offer.

State that is purely local to a component (e.g. "has this step been attempted?") stays in the
component, to avoid unnecessary global state.

## 6. Form strategy

- One multi-step form driven by the `application` store; the page orchestrates step visibility,
  navigation, and when to reveal errors; step components are dumb and just bind fields.
- The user can go **back and edit** any step, and the review step has per-section "Ändra" jumps.
- Errors are only shown after a step is "attempted" (on Next/Submit), which avoids yelling at the
  user before they've typed anything.
- A demo **"Fyll i exempeldata"** button prefills a valid application to speed up review.

## 7. Validation strategy

- A tiny, dependency-free rule toolkit (`shared/validation/validators.ts`) composes small rule
  functions returning an error string or `null`.
- Per-step schemas (`application-schema.ts`) produce a `FieldErrors` map and encode the business
  rules: amount 10 000–800 000 kr, duration 1–20 years, age ≥ 18, minimum income, and required
  consents.
- Because validation is pure and framework-agnostic, it is thoroughly unit-tested and could be
  swapped for Zod/Valibot behind the same contract.

## 8. Testing strategy

- **Pure logic** (loan math, currency formatting, offer sort/filter, status transitions, validation,
  offer generation) is unit-tested directly — this is where most bugs would live.
- **Store behaviour** (validation gating, navigation, submit success/failure transitions) is tested
  with Pinia.
- **Component test** for `AppCurrencyInput` covers label association, Swedish formatting, numeric
  emission, and accessible error wiring.
- **One E2E** (`e2e/application-flow.spec.ts`) drives the full journey: start → complete → submit →
  offers → select → sign → confirmation.

```bash
npm test          # unit + component (Vitest)
npm run test:e2e  # Playwright E2E (starts the dev server automatically)
```

## 9. Accessibility considerations

- Semantic HTML (`<fieldset>/<legend>`, `<ol>` steppers/timelines, `<main>`, headings in order).
- Every field has an explicit `<label>`; errors are wired via `aria-describedby` + `aria-invalid`
  and announced with `role="alert"`.
- An **error summary** appears on failed step advance and receives focus.
- Visible, consistent focus ring via a single design token; a "skip to content" link.
- Status is never conveyed by colour alone — badges/alerts/timelines include text and/or icons.
- The modal traps focus, restores it on close, and closes on Escape.
- `prefers-reduced-motion` is respected.

## 10. Performance considerations

- **Route-level lazy loading** — each page is its own chunk (see the build output).
- Derived data via `computed` (offer sorting/filtering) instead of watchers.
- `Intl` formatters are created once at module scope and reused.
- Minimal global state; component-local state stays local.
- Mock data is modular and tree-shakeable. Inline comments flag the notable trade-offs.

## 11. Mock API approach

- `shared/api/http.ts` simulates latency and can force failures (`shouldFail`) to exercise error
  states.
- `loan-service.ts` handles submit/fetch-offers/select; `bankid-service.ts` simulates start + poll.
- Offer generation (`mocks/offers.ts`) is **deterministic**: pricing is an explainable function of
  amount, duration, income and debt, and lenders can decline based on caps/income — no randomness,
  so tests stay stable.

## 12. Known limitations

- Effective interest uses a robust bisection approximation, not the exact regulatory APR formula.
- No persistence — a refresh resets the flow (deliberate for a demo).
- Currency formatting still uses the `sv-SE` locale (Swedish kronor); only UI text is translated.
- The BankID QR is a decorative placeholder; there is no real cryptographic signing.
- No auth, no real error logging/telemetry.

## 13. How this would evolve in production

- Replace `shared/api/*` mocks with real HTTP clients (same function contracts).
- Put BankID behind a real service adapter implementing the existing `start/poll` shape.
- Add persistence (resume application), auth, and server-driven eligibility.
- Swap the validation toolkit for a schema library if rules grow.
- Add analytics, error monitoring, and visual regression tests.
- Add more locales (e.g. Swedish) by dropping a JSON file in `src/i18n/locales/` and registering it in `src/i18n/index.ts`.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173

npm run build      # type-check + production build
npm run preview    # preview the production build

npm test           # unit + component tests
npm run test:e2e   # end-to-end test (installs browsers via: npx playwright install)
npm run lint       # ESLint
npm run format     # Prettier
```

> First-time E2E run: `npx playwright install chromium` to download the browser.
