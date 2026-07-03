# Architecture

This document explains *why* the app is shaped the way it is. For setup and features see
[`README.md`](./README.md).

## Why structure by domain/feature

The app is organised by **feature** (`loan-application`, `offer-comparison`, `dashboard`,
`bankid-signing`, `loan-calculator`, `landing`, `confirmation`) rather than by technical type
(`components/`, `stores/`, `views/`).

- **Cohesion & discoverability.** Everything needed to understand "the application flow" lives under
  `features/loan-application/` — its steps, store and page. You don't hop across four top-level
  folders to trace one feature.
- **Scalability.** New features are added as new folders without bloating shared directories. It
  also maps cleanly onto team ownership.
- **Clear blast radius.** Changes to a feature are contained; cross-feature usage is explicit
  through imports from `shared/` or `design-system/`.

Cross-cutting concerns that are genuinely shared live in `shared/` (types, utils, validation, api,
composables, layouts) and `design-system/` (primitives + tokens).

## Shared components vs feature components

- **Design-system components** (`design-system/components/*`) are **domain-agnostic** primitives:
  `AppButton`, `AppInput`, `AppSelect`, `AppCurrencyInput`, `AppModal`, etc. They know about
  variants, accessibility and tokens — **never** about loans. `AppCurrencyInput` is the one
  deliberate nod to the domain (Swedish kronor formatting), but it stays generic (any amount field).
- **Feature components** (e.g. `OfferCard`, `StatusTimeline`, `LoanCalculator`, the form steps)
  understand the domain and **compose** design-system primitives. They may read stores and domain
  types.

Rule of thumb: *if it could appear in an unrelated app, it belongs in the design system; if it knows
what a "loan offer" is, it belongs in a feature.*

## How the mocked API layer is separated from the UI

All asynchronous access goes through `src/shared/api/`:

- `http.ts` — the transport shim (`simulateRequest`, latency, forced failures, id generation).
- `loan-service.ts` — `submitApplication`, `fetchOffers`, `selectOffer`.
- `bankid-service.ts` — `startSign`, `pollSignStatus`.

Stores depend only on these service functions. The UI depends only on stores/composables. Nothing
outside `api/` and `mocks/` knows the data is generated client-side. This is the seam that keeps the
demo honest about what a production integration would touch.

## How the app could later integrate with a real backend

Because the service functions are the only I/O boundary:

1. Reimplement `loan-service.ts` with real `fetch`/HTTP calls, keeping the **same signatures and
   return types**.
2. Keep the domain types in `shared/types` as the API contract (or generate them from an OpenAPI
   spec).
3. Stores, composables, and components remain unchanged.

Error and loading states already exist in the UI (they're driven by the mock's latency/failure
switches), so wiring real failures is a matter of mapping HTTP errors to the existing `ApiError`
shape.

## How BankID integration would be isolated behind a service layer

The signing UI never talks to "BankID" directly. It uses the `useBankIdSigning` composable, which in
turn calls `bankid-service.ts` (`start` then `poll`). To go live:

- Replace the mock service body with calls to the real BankID orchestration (order + collect),
  keeping the `start`/`poll` contract and the `BankIdSession`/`BankIdStatus` types.
- The composable's polling loop, timeout enforcement and cleanup stay identical.
- The page — QR rendering, pending/timeout/error/success branches, desktop vs mobile instructions —
  needs no changes.

This isolation also means secrets and certificate handling live server-side; the frontend only ever
sees opaque `orderRef`/status.

## How design-system components stay reusable

- **Tokens, not magic values.** Colour, spacing, radius, shadow, typography and the focus ring are
  CSS custom properties in `tokens/tokens.css`. Components reference tokens, so restyling/theming is
  centralised.
- **No domain coupling.** Primitives take generic props (label, variant, error) and emit standard
  events; they don't import stores or loan types.
- **Accessibility built in.** Label association, `aria-describedby`/`aria-invalid`, focus management
  and semantic elements are handled once in the primitive, not re-solved per feature.
- **A single import surface.** The barrel `design-system/components/index.ts` lets features import
  `{ AppButton, AppInput }` without caring where files live.

## Internationalisation (i18n)

All user-facing text is managed through **vue-i18n** (Composition API mode). English is the
default locale, with Swedish also available. A language switcher in the header lets users
toggle between locales; the choice is persisted in `localStorage`.

### Translation file structure

Translations live in `src/i18n/locales/en.json` and are organised by domain:

- `common` — shared buttons, labels, error fallbacks
- `a11y` — accessibility-only text (aria-labels, screen-reader announcements)
- `nav` — navigation links
- `footer` — disclaimer and copyright
- `finance` — financial figure labels (monthly cost, effective rate, …) and unit labels (year/years)
- `landing` — landing page sections (hero, how-it-works, benefits, trust)
- `calculator` — loan calculator widget
- `loanApplication` — multi-step form: step labels, field labels, hints, validation errors, consent
- `dashboard` — dashboard page, timeline milestones and states
- `offers` — offer comparison page, card labels, sort/filter, error messages
- `bankid` — signing page states (idle, pending, success, timeout, error), instructions, summary
- `confirmation` — confirmation page, summary, next steps, reminder
- `notFound` — 404 page
- `enums` — human-readable labels for enum values (loan purpose, employment status, housing type,
  application status, offer sort keys)

### How translations are accessed

- **In components:** `const { t } = useI18n()` then `t('loanApplication.amount.label')` in template or script.
- **Outside components** (stores, services, validation): `import { t } from '@/i18n'` — this is the
  global translation function bound to the i18n instance.
- **Enum labels:** `labels.ts` exports ordered key arrays (e.g. `loanPurposeKeys`); components map
  over them and translate with `t('enums.loanPurpose.' + key)`.
- **Pluralisation:** `useI18nFormat()` (in `src/i18n/format.ts`) handles singular/plural for year
  labels (`1 year` vs `2 years`).
- **Interpolation:** Named parameters are used, e.g. `t('offers.count', { visible: 3, total: 5 })`.

### Adding a new locale (e.g. Swedish)

1. Create `src/i18n/locales/sv.json` with the same key structure as `en.json`.
2. Add `'sv'` to `SUPPORTED_LOCALES` in `src/i18n/index.ts`.
3. Import and register the `sv` messages in the `messages` map.
4. (Optional) Add a language switcher that calls `i18n.global.locale.value = 'sv'`.

### What is NOT translated

- **Currency/number formatting** still uses `sv-SE` locale via `Intl.NumberFormat` (Swedish kronor
  formatting with space thousands separator and `kr` suffix). This is deliberate for the demo and
  would be locale-aware in production.
- **The `AppCurrencyInput` component** formats/parse using the same `sv-SE` rules.

## Trade-offs made for the demo

- **Custom validation toolkit** instead of a schema library — smaller bundle and fully typed, at the
  cost of fewer built-in rules. Swappable behind the `FieldErrors` contract.
- **Approximate effective interest** via bisection rather than the exact regulatory APR formula —
  correct enough to be illustrative and testable, clearly documented as an approximation.
- **No persistence/auth** — keeps the demo focused on frontend architecture; a refresh resets state.
- **Deterministic mock pricing** — chosen over randomness so the UI shows meaningful variation while
  tests stay stable.
- **Native controls** (select, radio, range) over custom widgets — better accessibility and less
  code, accepting some visual constraints.
- **Two stores, not one** — slightly more wiring, but avoids a god-store and keeps offer concerns out
  of the application store.
