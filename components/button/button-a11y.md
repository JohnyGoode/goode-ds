---
component: button
version: 0.1.2
---

### Role and name

- Native `<button>` — role **button**, no ARIA needed.
- The accessible name is the visible label. An icon-only Button (not yet supported) will need
  `aria-label`.

### Keyboard

| Key | Action |
|---|---|
| <kbd>Tab</kbd> / <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to / from the Button |
| <kbd>Enter</kbd> or <kbd>Space</kbd> | Activates it |

### Focus

The focus ring appears on keyboard focus only (`:focus-visible`), never on click. It is drawn
outside the container, so it stays visible on any background. Contrast of the ring against the
canvas is checked by the token gate (≥ 3:1).

### Disabled

- `disabled` removes the Button from the tab order and from the accessibility tree's actionable
  set. Use it when the reason is obvious from the context.
- `aria-disabled="true"` keeps it focusable and announced as "dimmed / unavailable". Use it when
  the user needs to reach it to learn why — and block the click handler yourself.
- Disabled colours are exempt from contrast requirements, but the label must still be legible.

### Screen readers

| Platform | Announcement |
|---|---|
| VoiceOver (macOS, iOS) | "Save changes, button" · disabled: "Save changes, dimmed, button" |
| NVDA / JAWS | "Save changes, button" · disabled: "Save changes, button, unavailable" |
| TalkBack | "Save changes, button, double-tap to activate" · disabled: "disabled" |

### Target size

Size l (48px) meets the 44 × 44 target on its own. Sizes s (32px) and m (40px) meet WCAG 2.2 AA
target size (24 × 24) — on touch-first layouts use l, or keep 8px between adjacent targets.

### Colour contrast

The label colour on the background is checked in both themes by `tokens/contrast.json`
(`color.text.on-accent` on `color.bg.accent`, `color.text.primary` on `color.bg.neutral`, ≥ 4.5:1).
