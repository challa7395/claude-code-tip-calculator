# Tip Calculator — Documentation

## Project Overview

A single-page tip calculator built with React and TypeScript. Enter a bill amount and tip percentage to instantly see the tip amount and total. An optional split-bill section divides both figures across any number of people.

---

## Main Features

- **Tip calculation** — computes tip amount and total in real time as you type
- **Bill formatting** — displays the bill with thousands separators (e.g. `1,234.56`) when the field is not focused; reverts to raw value while editing
- **Integer-only tip and people inputs** — non-digit characters are silently ignored
- **Input limits enforced on entry** — values that would exceed the limit are rejected rather than corrected after the fact:
  - Bill: 0 – 100,000 (max 2 decimal places)
  - Tip: 0 – 100 %
  - Number of people: 2 – 50 (values below 2 are corrected to 2 on blur)
- **Bill splitting** — collapsible section showing tip per person and total per person
- **Reset** — clears all fields back to empty defaults

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI framework | React 19 |
| Language | TypeScript 6 |
| Build tool | Vite 8 |
| Styling | CSS Modules |
| Test runner | Vitest 4 |
| Component testing | React Testing Library + user-event |
| DOM matchers | @testing-library/jest-dom |
| Test environment | jsdom |

---

## File Structure

```
claude-code-tip-calculator/
├── src/
│   ├── App.tsx                          # Root component — state, handlers, layout
│   ├── App.module.css                   # Page, card, two-column layout, reset button
│   ├── App.spec.tsx                     # Integration tests
│   ├── main.tsx                         # React entry point
│   ├── index.css                        # Global resets / base styles
│   ├── test-setup.ts                    # Imports @testing-library/jest-dom
│   ├── constants/
│   │   └── defaults.ts                  # DEFAULTS object (bill, tip, people, splitOpen)
│   ├── utils/
│   │   ├── format.ts                    # fmt(), formatBillDisplay(), sanitizeBill()
│   │   └── format.spec.ts               # Unit tests for format utils
│   ├── styles/
│   │   └── shared.module.css            # Shared field/input/suffix/readonly styles
│   └── components/
│       ├── bill-input/
│       │   ├── bill-input.tsx           # Owns focused state; toggles formatted/raw display
│       │   ├── bill-input.types.ts      # BillInputProps
│       │   ├── bill-input.module.css
│       │   └── bill-input.spec.tsx
│       ├── tip-input/
│       │   ├── tip-input.tsx            # Text input with % suffix
│       │   ├── tip-input.types.ts       # TipInputProps
│       │   ├── tip-input.module.css
│       │   └── tip-input.spec.tsx
│       ├── result-field/
│       │   ├── result-field.tsx         # Read-only display field
│       │   ├── result-field.types.ts    # ResultFieldProps
│       │   ├── result-field.module.css
│       │   └── result-field.spec.tsx
│       └── split-section/
│           ├── split-section.tsx        # Collapsible people input + per-person results
│           ├── split-section.types.ts   # SplitSectionProps
│           ├── split-section.module.css
│           └── split-section.spec.tsx
├── vite.config.ts
├── tsconfig.app.json
├── package.json
└── index.html
```

---

## Setup Instructions

**Prerequisites:** Node.js 18 or later, npm.

```bash
# 1. Clone or download the project
cd claude-code-tip-calculator

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

---

## Main Scripts

| Script | Command | Description |
|---|---|---|
| `dev` | `npm run dev` | Start Vite dev server with HMR |
| `build` | `npm run build` | Type-check and build for production (`dist/`) |
| `preview` | `npm run preview` | Serve the production build locally |
| `lint` | `npm run lint` | Run ESLint across the project |
| `test` | `npm test` | Run Vitest in watch mode |
| `test:run` | `npm run test:run` | Run all tests once and exit |

---

## Running Tests

Tests use Vitest with jsdom and React Testing Library.

```bash
# Run all tests once (CI-friendly)
npm run test:run

# Watch mode — re-runs on file changes
npm test
```

### What is tested

| File | Coverage |
|---|---|
| `src/utils/format.spec.ts` | `fmt`, `formatBillDisplay`, `sanitizeBill` — edge cases, decimal handling, comma stripping |
| `src/components/result-field/result-field.spec.tsx` | Label, value, readOnly attribute |
| `src/components/bill-input/bill-input.spec.tsx` | Formatting on blur vs raw on focus, onChange/onBlur callbacks |
| `src/components/tip-input/tip-input.spec.tsx` | Label, % suffix, value rendering, onChange |
| `src/components/split-section/split-section.spec.tsx` | Toggle open/close, aria-expanded, per-person values, callbacks |
| `src/App.spec.tsx` | Full integration: calculations, split-bill math, all validation rules, reset |
