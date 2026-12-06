---
component: <id>
version: 0.1.0
---

### Role and name

Native element and role; where the accessible name comes from. ARIA only where HTML has no
equivalent.

### Keyboard

| Key | Action |
|---|---|

### Focus

Where focus goes, how it is shown (`:focus-visible` + the shared ring), what happens to it when
the component opens, closes or disappears.

### States

How each state is exposed (`disabled`, `aria-disabled`, `aria-pressed`, `aria-expanded`,
`aria-invalid` …) and announced.

### Screen readers

| Platform | Announcement |
|---|---|
| VoiceOver (macOS, iOS) | |
| NVDA / JAWS | |
| TalkBack | |

### Target size

Against WCAG 2.2 AA (24 × 24) and the 44 × 44 touch target.

### Colour contrast

Which pairs in `tokens/contrast.json` cover this component.
