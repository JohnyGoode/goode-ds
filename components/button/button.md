---
id: button
name: Button
version: 0.1.2
status: draft
summary: Triggers an action in the current context. Not for navigation — use a link.
figma: null
updated: 2026-12-07
---

# Button

> Reference component: the structure every other component copies. Colour and type follow the
> visual language (dial palette, Manrope labels); shape values are still placeholders.

## 1. Purpose

A Button starts an action in the current context: submit, save, open a dialog. It does not
navigate — that is a link. One primary Button per view region marks the main action.

## 2. Anatomy

| Part | Required | Notes |
|---|---|---|
| Container | yes | Carries the background, the radius and the focus ring |
| Label | yes | A verb or verb phrase, one line, never truncated |

## 3. Axes

Contract: [`capabilities.json`](./capabilities.json).

| Axis | Attribute | Values | Default |
|---|---|---|---|
| Variant | `data-variant` | `primary` · `secondary` | `primary` |
| Size | `data-size` | `s` · `m` · `l` | `m` |

## 4. States

| State | Trigger | Change |
|---|---|---|
| Rest | — | — |
| Hover | Pointer over it (hover-capable devices only) | Background → `*-hover` |
| Pressed | `:active` | Background → `*-pressed` |
| Focus visible | Keyboard focus | Focus ring `var(--gds-focus-ring-width)` in `var(--gds-color-border-focus)`, offset `var(--gds-focus-ring-offset)` |
| Disabled | `disabled` or `aria-disabled="true"` | Background `var(--gds-color-bg-disabled)`, label `var(--gds-color-text-disabled)` |

## 5. Behaviour

- Activates on click, <kbd>Enter</kbd> and <kbd>Space</kbd> (native `<button>`).
- The label never wraps or truncates; if it does not fit, the copy is too long.
- A Button inside a form is `type="submit"` only when it submits; otherwise `type="button"`.

## 6. Layout

| Property | Token |
|---|---|
| Height s / m / l | `var(--gds-button-height-s)` · `var(--gds-button-height-m)` · `var(--gds-button-height-l)` |
| Padding inline s / m / l | `var(--gds-button-padding-inline-s)` · `var(--gds-button-padding-inline-m)` · `var(--gds-button-padding-inline-l)` |
| Gap (label ↔ future icon) | `var(--gds-button-gap)` |
| Radius | `var(--gds-button-radius)` |

## 7. Colour

| Part | Primary | Secondary |
|---|---|---|
| Background | `var(--gds-color-bg-accent)` | `var(--gds-color-bg-neutral)` |
| Background hover | `var(--gds-color-bg-accent-hover)` | `var(--gds-color-bg-neutral-hover)` |
| Background pressed | `var(--gds-color-bg-accent-pressed)` | `var(--gds-color-bg-neutral-pressed)` |
| Label | `var(--gds-color-text-on-accent)` | `var(--gds-color-text-primary)` |

## 8. Typography

Size s → `var(--gds-button-label-s)` (Label S, 13px), m → `var(--gds-button-label-m)` (Label M, 14px), l → `var(--gds-button-label-l)` (Label L, 15px), each with its tracking. Manrope, the reading face. Weight: primary → `var(--gds-weight-on-accent-label)` (450 light, 550 dark — the label's polarity flips with the theme); secondary and disabled → `var(--gds-weight-label)` (500).

## 9. Motion

Background and label colour change on `var(--gds-motion-state)`. No movement. Reduced motion is
handled by the token.

## 10. Usage

- ✓ One primary Button per region; the rest secondary.
- ✓ Label says what happens: "Save changes", not "OK".
- ✕ Two primary Buttons side by side.
- ✕ A Button to navigate between pages.

## 11. Accessibility

See [`button-a11y.md`](./button-a11y.md).

## Changelog

| Version | Date | Change |
|---|---|---|
| 0.1.2 | 2026-12-07 | Labels move to Manrope (the reading face) with the type-role swap; sizes, weights and tracking unchanged |
| 0.1.1 | 2026-12-07 | Labels in IBM Plex Mono through the label styles (13 / 14 / 15px) with their tracking; primary label weight follows polarity; note updated |
| 0.1.0 | 2026-12-06 | First draft: primary / secondary, sizes s / m / l, placeholder tokens |
