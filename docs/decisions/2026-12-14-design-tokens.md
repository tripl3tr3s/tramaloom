# CSS tokens with Tailwind, both themes from one definition

| Field | Value |
| --- | --- |
| Date | 2026-12-14 |
| Status | Accepted |
| Decided by | tripl3tr3s |
| Related | [Design system guide](../design/design-system.md) |

## Context

The studio's look was about 600 hand-written Tailwind class strings using the default `zinc`
greys and one `sky` accent, plus hex values in CSS and TypeScript. It read as gloomy and generic
for a creative tool, and changing it meant editing dozens of files. The redesign ("Loom ink +
threads", from the app icon) needs dark and light themes, playful but optional motion, and a
system that is easy to tweak and extend.

## Options considered

### Option 1: tokens in TypeScript, generated to CSS

One typed source, usable from canvas code too. But it adds a build step, and the studio's chrome
is all CSS: the only canvas drawing with UI colors is the exported contact sheet, which should
not follow the theme anyway.

### Option 2: CSS custom properties, bridged to Tailwind with `@theme inline`

Primitives and semantic roles are plain CSS variables; Tailwind maps each role to a utility, so
every variant (`hover:`, `md:`, `data-*`) works and a theme switch needs no rebuild. The CSS is
the source of truth, and a Vitest test reads it to check contrast.

### Option 3: a component library (shadcn/ui or similar)

Brings a token convention and ready components, but also Radix and many dependencies, and it
would replace components that already handle the studio's specific needs (inert overlays, touch
targets, sliders drawn by hand).

## Decision

Option 2, with these parts:

- **Three tiers:** primitives (`tokens.css`), roles (`semantic.css`), Tailwind bridge (`theme.css`).
  Components use roles only.
- **Themes with `light-dark()`:** every role has both values in one line, chosen by
  `color-scheme`. No duplicated theme blocks to keep in step.
- **Named shape, shadow and type utilities** (`rounded-panel`, `shadow-mid`, `text-2xs`) instead
  of overriding Tailwind's built-in scales, so existing classes keep their meaning during the
  migration.
- **System fonts only.** No web font dependencies.
- **Motion through duration tokens**, all set to `0ms` under `prefers-reduced-motion`.
- **The theme toggle and its boot script come last**, once every screen uses tokens: `main`
  deploys on every push, and a half-migrated light theme must never be reachable.

## Consequences

- Restyling the studio is editing role values, mostly in one file.
- `light-dark()` needs Chrome 123, Firefox 120 and Safari 17.5 or later, or Tailwind's build
  (Lightning CSS) falls back for older browsers.
- A role that is not in the contrast test's pair list is not checked; new text and mark roles
  must be added to it.
- Raw palette classes still work until the migration is finished. The last PR of the stack
  removes Tailwind's default palette and adds a test that fails on raw colors in the source.
