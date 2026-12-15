# Design system: Loom ink + threads

The studio's look comes from tokens, so it can be tuned in one place and grown without
copy-pasting class strings. The palette is taken from the app icon: ink `#0d1b2a`, cream
`#f4efe1`, loom blue `#2f7fd8`, plus four more thread hues (coral, saffron, mint, violet).
The chrome stays calm; the artwork is the loudest thing on screen.

Decision record: [CSS tokens with Tailwind, both themes from one definition](../decisions/2026-12-14-design-tokens.md).

## Files

All in `apps/studio/src/design/`, imported in this order by `src/styles.css`:

| File | Tier | Holds |
| --- | --- | --- |
| `tokens.css` | 1. Primitives | Raw scales: `--ink-*`, `--cream-*`, `--loom-*`, `--coral-*`, `--saffron-*`, `--mint-*`, `--violet-*`, radius `--r-*`, type `--fs-*`, shadows, durations and easings. Named for what they are. |
| `semantic.css` | 2. Roles | What a color is for: surfaces, text, lines, accent, status, layer threads, syntax. Each role is `light-dark(<light>, <dark>)`. |
| `theme.css` | Bridge | Maps roles to Tailwind (`@theme inline`), so each is a utility with every variant. |
| `motion.css` | Motion | Animations (`animate-pop`, `animate-rise`, `animate-spin-once`, `animate-burst`) and the reduced-motion switch. |

## Rules

1. **Components use roles, never primitives or raw values.** Write `bg-surface-1 text-fg-muted`,
   not `bg-zinc-900 text-zinc-400` and not `#0b1522`.
2. **A new color is two steps:** a primitive in `tokens.css` (if the hue or shade is new), then a
   role in `semantic.css` with both a light and a dark value, then one line in `theme.css`.
3. **Contrast is tested.** `apps/studio/test/design-tokens.test.ts` resolves every role in both
   themes and checks WCAG: text pairs 4.5:1, marks and focus rings 3:1. A new text or mark role
   goes into its pair list.
4. **Art is not chrome.** Colors that end up in a picture (module defaults, lesson code, the
   exported contact sheet) are not tokens and do not follow the theme.

## Roles and their utilities

| Role (`semantic.css`) | Utility | Use |
| --- | --- | --- |
| `--bg-app` | `bg-app` | The page behind everything |
| `--surface-1` | `bg-surface-1` | Side panels, toolbar |
| `--surface-2` | `bg-surface-2` | Dialogs, menus, popovers |
| `--surface-3` | `bg-surface-3` | Toasts, cards on a dialog |
| `--control`, `--control-hover` | `bg-control`, `hover:bg-control-hover` | Resting buttons and fields |
| `--scrim` | `bg-scrim` | Behind a modal dialog |
| `--canvas-from`, `--canvas-to`, `--canvas-dot` | (CSS) | The stage behind the artwork |
| `--fg`, `--fg-muted`, `--fg-subtle` | `text-fg`, `text-fg-muted`, `text-fg-subtle` | Text, from primary to hints. All meet 4.5:1 |
| `--fg-disabled` | `text-fg-disabled` | Disabled text (exempt from contrast) |
| `--line`, `--line-strong` | `border-line`, `border-line-strong` | Hairlines and dividers |
| `--accent`, `--accent-hover`, `--fg-on-accent` | `bg-accent`, `hover:bg-accent-hover`, `text-on-accent` | Primary actions |
| `--accent-text` | `text-accent-fg` | Links, selected labels |
| `--accent-soft` | `bg-accent-soft` | Selected rows and chips |
| `--focus-ring` | `ring-focus`, `outline-focus` | Keyboard focus |
| `--selection` | `bg-selection` | Text selection |
| `--warn`, `--danger`, `--success` (+ `-soft`) | `text-warn`, `bg-warn-soft`, ... | Status text and its background |
| `--mark` | `text-mark`, `bg-mark` | The favourite star, the unsaved dot |
| `--thread-1` ... `--thread-5` | `bg-thread-1` ... | Layer color-coding, by position, cycling. Marks only, never text |
| `--syntax-*` | (CodeMirror theme) | Code editor highlighting |

Shape, shadow and type have their own named utilities, so Tailwind's built-in scales keep their
meaning: `rounded-control` (6px), `rounded-panel` (8px), `rounded-dialog` (12px), `rounded-pill`;
`shadow-low`, `shadow-mid`, `shadow-high`; `text-2xs` (11px).

## Themes

Every role holds both themes, and `color-scheme` picks one. To show a subtree in the other
theme, set `data-theme="light"` (or `"dark"`) on it, not just `color-scheme`. The build
polyfills `light-dark()` for older browsers with variables that resolve where a role is
declared, so the roles are declared again on every `[data-theme]` element.

The studio ships dark only while its screens move onto tokens. Once they all have, `:root` will
follow the system (`color-scheme: light dark`), and a toggle will store a choice as
`[data-theme="light" | "dark"]`.

## Motion

Motion is small, quick and playful, and never carries meaning on its own.

| Token | Value | For |
| --- | --- | --- |
| `--dur-fast` | 120ms | Hover, press, color changes |
| `--dur-base` | 200ms | Pop-ins, toasts |
| `--dur-slow` | 320ms | One-shot flourishes (reroll spin, favourite burst) |
| `--motion-out` (`ease-soft`) | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Things settling |
| `--motion-spring` (`ease-spring`) | `linear(...)`, one small overshoot | Things arriving |

Every animation and transition reads a `--dur-*` token. Under `prefers-reduced-motion: reduce`
they are all `0ms`, which turns the motion off everywhere at once. Write
`duration-(--dur-fast)`, never a literal duration.
