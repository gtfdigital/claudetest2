# claudetest2

## Project overview

Pure HTML + CSS login/register page. No JavaScript framework, no bundler. The only Node tooling is Jest for structural/accessibility tests.

## Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styles | CSS3 (custom properties, no preprocessor) |
| Tests | Jest 29 + jest-environment-jsdom |

## Commands

```bash
npm test          # run Jest test suite (32 tests)
```

## Key conventions

- All styles live in `styles.css`; design tokens are CSS custom properties in `:root`
- Tab switching is done with the CSS radio-input sibling selector trick — no JavaScript
- `tabindex="-1"` on radio inputs keeps them out of keyboard focus order
- "Forgot?" link sits outside `<label>` so AT does not read it as part of the password field's accessible name
- `--clr-text-muted` is for decorative/non-interactive text only; interactive text must use `--clr-text-secondary` or higher

## Known limitations

- The CSS-only tab pattern cannot manage `aria-selected` state or arrow-key navigation (ARIA APG tab pattern requires JavaScript for full compliance)
