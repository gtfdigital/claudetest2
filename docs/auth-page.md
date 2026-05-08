# Auth Page — Technical Documentation

## Overview

`index.html` + `styles.css` implement a dummy login/register page with no JavaScript. Two forms (Login and Register) are presented as tabs; switching between them is handled entirely in CSS.

## Files

| File | Description |
|------|-------------|
| `index.html` | Markup, ARIA attributes, form structure |
| `styles.css` | All styles; design tokens in `:root` |
| `__tests__/auth-page.test.js` | Jest + JSDOM structural and accessibility tests |

## CSS tab-switching mechanism

The tab toggle uses the **radio-input sibling selector trick**:

```html
<!-- Two hidden radio inputs sit as first children of .auth-card -->
<input type="radio" id="tab-login"    name="auth-tab" checked tabindex="-1" />
<input type="radio" id="tab-register" name="auth-tab"         tabindex="-1" />

<!-- Tab labels are <label> elements pointing at those radios -->
<label for="tab-login"    id="tab-login-label"    role="tab">Sign in</label>
<label for="tab-register" id="tab-register-label" role="tab">Create account</label>

<!-- Panels are general siblings of the radios -->
<section id="panel-login"    role="tabpanel" aria-labelledby="tab-login-label">…</section>
<section id="panel-register" role="tabpanel" aria-labelledby="tab-register-label">…</section>
```

The CSS general sibling combinator (`~`) makes active/inactive state work:

```css
/* Show the correct panel */
#tab-login:checked    ~ #panel-login    { display: block; }
#tab-register:checked ~ #panel-register { display: block; }

/* Highlight the active tab label */
#tab-login:checked    ~ .tab-strip .tab-label:nth-child(1) { color: var(--clr-accent); }
#tab-register:checked ~ .tab-strip .tab-label:nth-child(2) { color: var(--clr-accent); }

/* Slide the indicator bar */
#tab-login:checked    ~ .tab-strip .tab-indicator { transform: translateX(0%);   }
#tab-register:checked ~ .tab-strip .tab-indicator { transform: translateX(100%); }
```

The "Sign in instead" / "Create one free" links at the bottom of each panel are also `<label>` elements, so clicking them toggles the radio without JavaScript.

`tabindex="-1"` on the radio inputs prevents keyboard users from landing on invisible, unlabelled controls.

## Design tokens

All visual primitives are CSS custom properties on `:root`:

```css
--clr-bg:            #111110   /* page background */
--clr-surface:       #1a1a18   /* card surface */
--clr-surface-2:     #222220   /* input background */
--clr-accent:        #c9a84c   /* warm amber — primary accent */
--clr-text-primary:  #f0ebe0   /* primary text */
--clr-text-secondary:#9a9488   /* secondary text (≥4.5:1 on all surfaces) */
--clr-text-muted:    #5c5a54   /* decorative/non-interactive text only */
```

> **Important:** `--clr-text-muted` fails WCAG AA for body text. Only use it for decorative elements or elements with `aria-hidden="true"`. Interactive text must use `--clr-text-secondary` or higher.

## Accessibility notes

| Issue | Mitigation |
|-------|-----------|
| Radio inputs are invisible but focusable | `tabindex="-1"` on both radio inputs |
| `aria-labelledby` on tabpanels must point to labelled elements | Tab labels carry `id="tab-login-label"` / `id="tab-register-label"` |
| "Forgot?" link inside `<label>` poisons the password field's accessible name | Link placed in a `.field__label-row` wrapper outside `<label>` |
| Decorative background orbs and icons announced by AT | `aria-hidden="true"` on `.bg-layer`, all `.field__icon`, `.btn-primary__arrow`, `.tab-indicator`, `.logo__mark` |
| Motion sensitivity | All animations/transitions set to `0.01ms` under `prefers-reduced-motion: reduce`; `scroll-behavior: auto` also applied |
| Windows High Contrast | `@media (forced-colors: active)` block restores visible borders on inputs and button |

### Known ARIA limitation

The CSS-only radio hack cannot:
- Set `aria-selected="true/false"` on tabs dynamically
- Implement arrow-key navigation between tabs (ARIA APG requires Left/Right arrow keys within a tablist)

These require JavaScript. The current implementation is functional for mouse/touch users and partially functional for keyboard users (Tab key reaches tab labels; Space/Enter activates them in most browsers), but does not fully satisfy the ARIA tab widget pattern.

## Testing

Tests are in `__tests__/auth-page.test.js` using Jest + `jest-environment-jsdom`.

```bash
npm test
```

The suite (32 tests) covers:
- Radio input structure (checked state, shared name)
- Tab strip ARIA roles
- Login and register form field presence and label associations
- `required` attributes on all non-checkbox inputs
- `aria-hidden` on decorative elements
- `lang` attribute, viewport meta, title, stylesheet link
- Switch-link `role="button"` and `for` attribute targets

No CSS is evaluated in tests (JSDOM does not apply stylesheets); tab-visibility switching is a CSS concern verified by visual inspection.
