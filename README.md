# Wyze Security Bundle Builder

React coding exercise for a responsive Wyze-style bundle builder. The app lets
users configure security products across four accordion steps and keeps a live
review panel in sync with quantities, variants, discounts, and totals.

## Run Instructions

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

The local dev server runs at:

```text
http://localhost:5173
```

Useful scripts:

```bash
npm run build
npm run preview
npm run lint
```

This project is client-only. It does not require environment variables, a
database, or a backend service.

## Data

Product and step data live in:

```text
src/data/products.json
```

The UI is rendered from this JSON instead of hardcoded per-product JSX. Product
images, review icons, step icons, and local fonts are stored under `public/`.

## Project Structure

```text
src/
  App.tsx
  data/
    products.json
  context/
    LayoutContext.tsx
    SystemContext.tsx
    useLayoutMode.ts
    useSystem.ts
  components/
    Builder.tsx
    AccordionStep.tsx
    ProductCard.tsx
    QuantityStepper.tsx
    VariantSelector.tsx
    ReviewLineItem.tsx
    ReviewPanel.tsx
    review/
      ReviewPanel.tsx
      ReviewItemsColumn.tsx
      ReviewSummary.tsx
      ReviewParts.tsx
      types.ts
  lib/
    format.ts
  types/
    index.ts
```

## Implementation Notes

- The initial selected bundle matches the supplied Figma review totals:
  - Compare-at total: `$238.81`
  - Current total: `$187.89`
  - Savings: `$50.92`
- Product variants are tracked independently, so selecting a different color
  does not erase quantities from another color.
- The review panel is derived from selected quantities and grouped by category.
- The layout supports vertical and horizontal review modes through React
  context.
- `Save my system for later` persists selections and active variants to
  `localStorage`.

## Decisions and Tradeoffs

- The implementation prioritizes matching the provided Figma screenshots:
  compact product cards, local Gilroy/TT Norms font files, Wyze-style imagery,
  purple accents, pale blue review panels, and responsive mobile stacking.
- The app uses local JSON as the data source because the backend/API bonus was
  optional.
- Checkout is a prototype action. It shows a short confirmation state instead
  of starting a real checkout flow.
- Some layout values intentionally use precise Tailwind arbitrary values to
  stay close to the Figma measurements.

## Verification

The app was checked with:

```bash
npm run build
npm run lint
```
