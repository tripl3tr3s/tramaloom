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
| `motion.css` | Motion | Animations (`animate-pop`, `animate-rise`, `animate-spin-once`, `animate-burst`), their keyframes, and the reduced-motion switch. |
| `components.css` | Components | Component classes for the studio's repeated patterns (below). |
| `threads.ts` | Helper | `threadColor(index)`: a layer's thread color by its position. |

## Rules

1. **Components use roles, never primitives or raw values.** Write `bg-surface-1 text-fg-muted`,
   not `bg-zinc-900 text-zinc-400` and not `#0b1522`.
2. **A new color is two steps:** a primitive in `tokens.css` (if the hue or shade is new), then a
   role in `semantic.css` with both a light and a dark value, then one line in `theme.css`.
3. **Contrast is tested.** `apps/studio/test/design-tokens.test.ts` resolves every role in both
   themes and checks WCAG: text pairs 4.5:1, marks and focus rings 3:1. A new text or mark role
   goes into its pair list.
4. **Raw colors fail the tests.** Tailwind's own palette is switched off in `theme.css`, so
   `bg-zinc-800` draws nothing. `apps/studio/test/raw-colors.test.ts` fails on any palette
   class, and on any hex color outside the few files that draw art.
5. **Art is not chrome.** Colors that end up in a picture (module defaults, lesson code, the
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
| `--thumb` | (CSS) | Slider thumbs |
| `--paper` | `bg-paper` | The plotter preview's paper: white in both themes |
| `--thread-1` ... `--thread-5` | `bg-thread-1` ... | Layer color-coding, by position, cycling. Marks only, never text |
| `--syntax-*` | (CodeMirror theme) | Code editor highlighting |

Shape, shadow and type have their own named utilities, so Tailwind's built-in scales keep their
meaning: `rounded-control` (6px), `rounded-panel` (8px), `rounded-dialog` (12px), `rounded-pill`;
`shadow-low`, `shadow-mid`, `shadow-high`; `text-2xs` (11px).

## Component classes

Defined in `components.css` as Tailwind `@utility` classes, built from roles only. They take
variants (`md:btn`) and sit in the utilities layer, so a plain utility next to one adjusts it
(`btn px-3`). Preview them all with `pnpm dev`, then open `/design.html`.

| Class | Use |
| --- | --- |
| `btn` | Quiet button: toolbar actions. Add one weight modifier when needed: |
| `btn btn-solid` | Filled secondary: Show code, Load |
| `btn btn-primary` | The one main action in a place: Export, Run code |
| `btn btn-danger` | Destructive: Delete, Remove layer |
| `btn icon-btn` | Square, one icon. Needs an `aria-label` |
| `chip` | Toggle pill; on with `aria-pressed="true"` or `data-on` |
| `field` | Text inputs and selects |
| `kbd`, `badge` | A key in a shortcut; a small count or label |
| `panel`, `panel-header`, `section-title` | Side panels and their headings |
| `scrim` + `dialog` | A modal: `scrim` covers the stage and centers the `dialog` card |
| `menu` + `menu-item` | Drop-down menus; `aria-disabled="true"` on an item dims it |
| `toast` | A short message that comes and goes |
| `divider`, `divider-v` | Separators: across, and between toolbar groups |
| `swatch` | A color sample; set its color inline |
| `thread-stripe` | A layer's color mark. Set `--thread` with `threadColor(i)`; grows when its row has `aria-selected="true"` or `data-selected` |
| `stage` | The background behind the artwork: vignette and a faint dot grid |

A pattern that repeats in three places becomes a class here; a one-off stays as utilities.

## Trying changes

`/design.html` on the dev server shows every role, class and animation in both themes. Its side
panel lists the primitive colors with a picker each: changes apply live, and "Copy changed"
puts the edited lines on the clipboard, ready to paste into `tokens.css`. The page is not a
build input, so it never ships.

## Themes

Every role holds both themes, and `color-scheme` picks one. To show a subtree in the other
theme, set `data-theme="light"` (or `"dark"`) on it, not just `color-scheme`. The build
polyfills `light-dark()` for older browsers with variables that resolve where a role is
declared, so the roles are declared again on every `[data-theme]` element.

The studio follows the system (`:root { color-scheme: light dark }`). The theme button in the
toolbar (and "Theme" in the phone menu) cycles system, light and dark, and stores a choice in
`localStorage["tramaloom.theme"]` as `<html data-theme>`. `public/theme-boot.js` applies a stored
choice before the first paint, so the page never flashes the other theme. It is a separate file
because the content security policy allows no inline scripts. `src/design/theme.ts` keeps the
attribute and the browser bar color in step afterwards.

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
