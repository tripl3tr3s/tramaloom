# Changelog

Notable changes to Tramaloom. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow the rules in [CONTRIBUTING.md](CONTRIBUTING.md#releases): a major version means an existing module draws differently (`ENGINE_VERSION` changed).

## [Unreleased]

### Added

- Studio: light theme. The studio follows the system's light or dark setting, and a toolbar button chooses one for this browser.
- Studio: each layer has a thread color, shown in the layer list and next to its settings.
- Design system: color, shape, type and motion tokens, component classes and a dev-only style page (`/design.html`). Guide: [docs/design/design-system.md](docs/design/design-system.md).

### Changed

- Studio: a new look, "Loom ink + threads", taken from the app icon: ink and cream surfaces, a loom blue accent and four thread colors, with small motions (dialogs pop in, the reroll icon spins, a starred seed bursts) that switch off when the system asks for reduced motion.

## [0.1.0] - 2026-11-23

First public release, live at [tramaloom.com](https://tramaloom.com). Engine version 1.

### Added

- Engine: seeded PRNG with named sub-streams, the param system with vary and lock, a display list in normalised space, SVG and Canvas2D renderers, frozen reference outputs, and cross-browser determinism checks in Chromium, Firefox and WebKit.
- 24 modules: Canvas, Palette, Grid, Cell fill, Insets, Tiles, Circuits, Maze, Halftone, Hatching, Celtic knot, Pipes, Flow, Contour, Circle packing, Threads, Phyllotaxis, Spirograph, Waves, Attractor, Spiral, Ridgelines, Symmetry and Post.
- 15 presets: Starter, Breadboard, Weave, Quilt, Nest, Totem, Labyrinth, Currents, Knotwork, Topography, Waterworks, Specimens, Resonance, Bloom and Chaos.
- Studio: layer stack, generated settings with help, rendering in a Web Worker, share links, undo and redo, shortcuts, offline app, phone layout.
- Exploration: mutation grid, breeding, Library, favourites, tile preview.
- Long-form: traits and rarity, census, contact sheet, batch export, pen plotter export, self-hosted mint export.
- Script layers in a sandbox, with a consent prompt for code from other people, Code view and Remix.
- Learn: four lessons, a plotter guide and a glossary, in English and Spanish. The whole studio switches between English and Spanish.

[Unreleased]: https://github.com/tripl3tr3s/tramaloom/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/tripl3tr3s/tramaloom/releases/tag/v0.1.0
