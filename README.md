# Tramaloom

A free, open-source studio for generative art built on a grid. You make a piece by stacking layers and moving sliders, not by writing code. Every picture is a **document** (your layers and settings) plus a **seed**, so the same pair always draws exactly the same image, in any browser.

**Try it at [tramaloom.com](https://tramaloom.com)**

| | | |
|:---:|:---:|:---:|
| <img src="docs/gallery/breadboard.webp" width="260" alt="Breadboard: thin lime circuit traces winding between hexagon cells in orange, red, green, cream and near-black on a blue background"> | <img src="docs/gallery/knotwork.webp" width="260" alt="Knotwork: a dense orange Celtic knot woven over and under, with one teal and one black strand crossing it diagonally, on deep maroon"> | <img src="docs/gallery/topography.webp" width="260" alt="Topography: white, peach and pink contour lines of a noise landscape split by a fault line, crossed by straight blue threads, on deep purple"> |
| **Breadboard** | **Knotwork** | **Topography** |
| <img src="docs/gallery/bloom.webp" width="260" alt="Bloom: green dots of different sizes in a loose sunflower spiral over fine white wavy lines, on near-black"> | <img src="docs/gallery/currents.webp" width="260" alt="Currents: sweeping streamlines in red, orange, gold and white, with small cross-hatched patches, on dark navy"> | <img src="docs/gallery/specimens.webp" width="260" alt="Specimens: spirograph flowers, stars and rings of different sizes in orange, gold and teal, on near-black"> |
| **Bloom** | **Currents** | **Specimens** |

Six pieces made with the built-in presets. Open a preset from the Library (`L`) and press `R`: every seed draws a new variation.

<!-- Demo GIF slot: record about 10 s of pressing R, the mutation grid (M) and a vary range, save as docs/demo.gif (under 5 MB), then replace this comment with:
![Pressing R for new seeds, then exploring variations in the mutation grid](docs/demo.gif)
-->

Tramaloom runs entirely in your browser. There is no account, no server and no tracking. It works offline once loaded and can be installed as an app.

## Try it in two minutes

![The Tramaloom studio on first visit: the welcome card over a blue grid piece, with the layer stack on the left and the Palette settings on the right](docs/tramaloom-onboarding.png)

1. **Press `R` a few times.** Each press draws a new seed: the same settings, a different outcome. Left and Right walk back through the seeds you have seen.
2. **Open a preset.** Press `L` for the Library and pick one, such as **Knotwork** or **Bloom**.
3. **Change something.** Click a layer on the left, then move a slider on the right. Every setting has an **i** button that says what it does, and **Help** at the top of the panel shows them all.
4. **Let the seed decide.** Click **vary** on a setting: from now on each seed picks a value inside the range you set. Press `R` again to see the range at work.
5. **Explore.** Press `M` for the mutation grid: eight variations of your piece around it. Click one to make it the new centre, and keep walking.
6. **Keep it.** Press `B` to star a seed you like, and use **Export** to save an image, the document or a share link.

Press `?` at any time for every keyboard shortcut.

## Core ideas

**Seed.** A 64-character code that drives every random choice in the piece. A new seed is a new outcome of the same design. Seeds you star (`B`) appear in a strip under the canvas.

**Layers.** A piece is a stack of layers that run top to bottom. Each layer is a *module* (Grid, Tiles, Maze...) with its own settings. The stack has three parts:

- **Pinned at the top:** Canvas, Palette and Grid. Every drawing layer depends on them, so they cannot be moved, removed or hidden.
- **Free in the middle:** the drawing layers, in any order. A second Grid, Palette or Symmetry here becomes a **Re-grid** (the layers below it draw on its cells), a **Re-palette** (new colors for the layers below) or a **Mirror** (mirrors only what is above it).
- **Pinned at the end:** Symmetry, then Post. Optional, but always last when present.

**Fixed or varying.** Every setting is either fixed (you choose the value) or varying (**vary**: the seed chooses). A varying number takes a range and a shape for how values spread inside it:

| Spread | Means |
|---|---|
| even | every value in the range equally likely |
| lean low / lean high | values gather toward the low or the high end |
| middle | values gather around the centre |

A varying choice (a palette, a shape) takes **weights** instead: the bars show each option's chance. **lock** pins a varying setting to its fixed value without forgetting the range.

**Color rules.** Most drawing modules pick colors by one of these rules:

| Rule | Picks |
|---|---|
| contrast | palette colors that stand out from what is underneath |
| zone | the colors of the palette zone at that spot (Palette > Zones) |
| palette | any palette color |
| single | the one color you set |
| ramp | steps through the palette in order, low to high or centre to rim (some modules) |

## Modules

Add layers with **+ Add**. Settings for each module are grouped, explained by their **i** buttons, and only shown when they apply in the current mode.

**Setup** (pinned)

| Module | What it does |
|---|---|
| Canvas | Format, margin and background. Always the first layer. |
| Palette | Chooses the colors and splits the canvas into color zones. |
| Grid | Lays out cells inside the frame, with optional subdivision and a mask (circle, diamond, noise) that removes cells. |

**Drawing on the grid** (they need a Grid above them; the layer list warns you if not)

| Module | What it draws |
|---|---|
| Cell fill | Fills cells with palette colors: squares, rounded squares, circles, triangles, hexagons or stars. |
| Insets | Concentric squares or circles nested inside cells, filled or as outlines. **Wobble** nudges each one off centre for a hand-drawn look. |
| Tiles | Truchet tiles (arcs, diagonals, triangles, quarter discs) rotated per cell. Arcs join up into continuous curves. |
| Circuits | Circuit-board wires routed along the grid, capped with terminals. |
| Maze | A maze carved through the grid, drawn as walls or as the corridors. |
| Halftone | A dot, square or diamond in every cell, sized by noise, distance from the centre, a gradient or chance. |
| Hatching | Parallel or crossed lines inside each cell. Single strokes, made for pen plotters. |
| Celtic knot | Interlaced knotwork, over and under. Breaks turn plain plaitwork into separate knots. |
| Pipes | Pipework with bends, tees, crosses and capped ends, one color per connected network. |

**Free-form** (they use the frame, and the grid mask if you want)

| Module | What it draws |
|---|---|
| Flow | Streamlines that follow the contours of a noise field. |
| Contour | Topographic lines of a noise landscape, optionally sheared by fault lines. |
| Circle packing | Circles that fill the frame without touching: filled, ringed or as concentric ripples. |
| Threads | Threads sagging between the frame edges: a web, a loom's warp, or hammocks. |
| Phyllotaxis | Sunflower spirals at the golden angle, one large or one per cell. |
| Spirograph | Gear-wheel curves that close on themselves, or harmonograph pendulum traces. One large or one per cell. |
| Waves | Chladni plate figures (the patterns of a vibrating plate) or interference rings. |
| Attractor | A strange attractor (Clifford or de Jong): one point hopping thousands of times, drawn as a cloud of dots. |
| Spiral | One continuous line spiralling out from the centre, pushed in and out by noise. One large spiral or one per cell; a single stroke each, so it plots without lifting the pen. |
| Ridgelines | Stacked lines lifted into peaks by noise, seen side-on like a mountain range. Lines in front hide the ones behind, worked out as geometry, so a pen plot hides them too. |

**Finishing** (pinned at the end)

| Module | What it does |
|---|---|
| Symmetry | Mirrors or rotates everything the layers above it have drawn. |
| Post | Hand-made jitter, an optional border, and film grain on top. |

**Presets** (Library, `L`): Starter, Breadboard, Weave, Quilt, Nest, Totem, Labyrinth, Currents, Knotwork, Topography, Waterworks, Specimens, Resonance, Bloom and Chaos. Each one varies with the seed; open one and press `R`.

## Features

- **Mutation grid (`M`).** Eight variations around your piece; click one to adopt it and keep exploring. Set how far they stray, limit them to the selected layer, or give each its own seed.
- **Breeding.** In the mutation grid, switch to **Breed** and pick a partner preset: each child takes every setting from one parent or the other. Your locked settings never change.
- **Favourites (`B`).** Stars the current seed. The strip under the canvas draws every starred seed with your *current* settings, so one edit previews across all of them. A star keeps the seed only: to keep a finished piece, save it to the Library or copy its link.
- **Library (`L`).** Built-in presets plus your own saved pieces.
- **Tile preview (`T`).** Shows the piece repeated 3x3, to check that a pattern's edges join. Set the Canvas margin and corner radius to 0 for a seamless repeat.
- **Undo and redo (`Ctrl+Z`, `Ctrl+Shift+Z`).** Every edit, including resets. A dot next to the name means there are changes you have not saved.
- **Reset.** The circular arrow on a setting returns it to the default; **Reset all** does the whole layer.
- **Code.** In the settings panel, **Code** shows the source that draws the selected layer, with a short guide to reading it. Every look in Tramaloom is a small, commented file: a first step into generative art coding. **Remix** makes that code your own as a script layer.
- **Script layers.** **Add > Script** makes a layer drawn by your own code. See [Write your own layer](#write-your-own-layer).
- **Learn, in English and Spanish.** Four short lessons in writing your own layer (**Your first grid**, **Seeds and randomness**, **Smooth noise**, **Lines for the plotter**), each adding a script layer and explaining its code beside the editor, with **Show me** to see a step done. Learn also has **Plot your first piece**, a no-code guide from a preset to paper, and a **Glossary** of the words the studio uses.
- **English and Spanish.** The whole studio switches language (in Welcome, Learn, the `?` shortcuts list, or **More** on phones); a Spanish browser starts in Spanish. Module, setting and preset names switch too; saved documents, share links and minted pieces keep the English ids, so a piece made in Spanish opens the same in English.
- **Export.** PNG at 2000 or 4000 px (re-rendered, never upscaled), SVG, the document as a `.tramaloom.json` file, and a share link.
- **Edition (`E`), advanced.** Optional tools you do not need to make or export a picture. For long-form editions: traits and rarity, a census over many seeds, a contact sheet, batch export, pen plotter export and a self-hosted mint export. See [Long-form workflow](docs/long-form.md).
- **Plotter export (Edition > Plotter).** An SVG for pen plotters on A5, A4, A3 or Letter: every shape becomes its outline, one layer per color (one pen each), with the drawing distance and an estimated plotting time. Filled shapes are outlined, not shaded: add a Hatching layer for shading. Grain is left out unless you ask for it, and dot drawings (Attractor) plot as one pen tap per dot, which can take hours.

## Plot your first piece

No code needed. The same guide is in the studio under **Learn**, in English and Spanish.

1. **Start from lines.** Open the Library (`L`) and pick **Currents**, **Topography**, **Knotwork**, **Specimens** or **Resonance**: they are all lines. Avoid **Chaos** at first: it is thousands of dots, each a pen tap, and would take hours.
2. **Find a seed you like.** `R` for new seeds, Left to go back, `B` to star. Fewer, longer lines plot faster.
3. **Check what the pen will draw.** **Edition > Plotter** shows the plot on paper: every shape becomes its outline, one pen per color. Add a **Hatching** layer to shade filled areas, or hide layers you do not want plotted.
4. **Set up the paper.** Paper size, margin and orientation; the pen list shows each color's drawing distance and an estimate of the time.
5. **Save the file.** **Download SVG** gives one file with a layer per pen, in millimetres; **One file per pen** suits plotters that take one pen at a time. Open it in your plotter's software (for example Inkscape with your plotter's extension).
6. **Plot.** Try cheap paper first. Plot one pen, change pens, plot the next. Copy the share link or save the document to plot it again later.

## Glossary

- **Seed** and **hash.** The seed makes every random choice in a picture; the hash is how it is written (64 letters and digits). Same settings and seed, same picture.
- **Layer**, **setting.** A layer is one step of the picture; settings are the values it reads (params, in code).
- **Vary**, **lock.** Vary lets the seed pick a setting inside a range; lock keeps it as it is when mutating or breeding.
- **Document**, **share link.** The layers and settings, saved as a file or held in a link with the seed.
- **Mutate**, **breed.** Variations of a piece, or children of two pieces.
- **Trait**, **rarity**, **census.** Named features collectors read, how often each value turns up, and the count that checks it over many seeds.
- **Edition**, **mint.** Many pieces from one document, one per seed; minting publishes it so each collector gets their own.
- **Plotter**, **pen lift.** A machine that draws with a real pen; every separate line lifts the pen, which takes most of a plot's time.
- **Script layer**, **sandbox.** A layer drawn by your own code, run walled off from your saved pieces and the internet.

## Write your own layer

New to code? Start with **Learn** in the toolbar: four short lessons, in English or Spanish, walk you through your first script layer.

**Add > Script** asks where the new layer's code should start: **Learn to code it** (the lessons), **Start from a built-in layer** (that layer's own code, as a new script layer), **Example: rings** (a short commented example, close to the built-in **Insets** layer set to circle and stroke) or **Blank** (just the structure). The code opens in an editor under the canvas, and you can change it line by line; the picture redraws about half a second after you stop typing.

```js
layer({
  label: "Rings",
  params: {
    rings: { kind: "int", label: "Rings", help: "How many rings in each cell", min: 1, max: 12, default: 4 },
  },
  apply(scene, v, ctx) {
    const rng = ctx.rng("rings");
    const items = [];
    for (const cell of scene.cells) {
      // ... push { type: "circle", cx, cy, r, stroke: "#1d3557" } and friends
    }
    return addItems(scene, items);
  },
});
```

- **params** become settings in the panel, with vary, lock, traits and the mutation grid, exactly like the built-in layers. The kinds are `number`, `int`, `enum`, `bool` and `color`.
- **apply(scene, v, ctx)** runs once per picture. `v` holds this seed's settings, `ctx.rng("name")` gives numbers the seed decides, and `Math.random` follows the seed too.
- **Shapes** are `rect`, `circle`, `polyline` and `dots`, measured so that the short side of the canvas is 1. Exports, plotter SVG and share links work as for any layer.
- **Helpers** are the ones the built-in layers use: `addItems`, `dsin`, `dcos`, `TAU`, `makeNoise2D`, `chance`, `int`, `shuffled`, `pickColor` and more. The editor lists them. Use `dsin` and `dcos` rather than `Math.sin` and `Math.cos`: the editor warns about math that can differ slightly between browsers.
- **Remix a built-in layer.** In any drawing layer's **Code** view, **Remix** turns that layer into a script layer with the module's own code, comments included. It draws exactly the same picture until you change something, and undo turns it back.
- **Mistakes are safe.** An error shows its line, and the last working version keeps drawing until the code works again.
- **Isolated.** Scripts run in a sandbox: a separate, locked-down page with no network access and no way to see your Library or other saved data. A script that runs too long is stopped.
- **Code from other people waits for a yes.** When a share link, an opened file or an imported Library entry brings script code you have not run before, the picture leaves those layers out and a notice offers **Run the code**, **Show the code** (to read it first) or **Keep hidden**. Code you write or remix, and code you have approved, runs without asking in this browser.
- **Batch and mint export** work with script layers. Batch draws each piece in the sandbox, one at a time. A minted `index.html` carries the code and a 3 KB compiler, and runs it in its own page like any generative piece; its content security policy then allows compiling code (`'unsafe-eval'`), which pieces without script layers never get. Code must be yours or approved before it can be minted.

## Shortcuts

| Key | Does |
|---|---|
| `R` | new random seed |
| Left / Right | previous / next seed (the trail is remembered) |
| `C` | copy the seed |
| `B` | star the seed |
| `S` / `Shift+S` | PNG at 2000 / 4000 px |
| `G` | debug panel (seed, timing, resolved values) |
| `F` | fullscreen viewport |
| `T` | tile preview (3x3) |
| `Ctrl+Z` / `Ctrl+Shift+Z` | undo / redo |
| `M` | mutation grid (1-9 adopt, `R` shuffle, `Esc` close) |
| `L` | library |
| `E` | edition |
| `Alt+Up` / `Alt+Down` | move the focused layer |
| `?` | every shortcut, in one list |

## Where your work lives

There is no server. A piece is kept in three ways, and only two of them last:

- **Share link** (Export > Copy share link, or the address bar): the document and seed live in the URL. Lasting.
- **Saved file** (Export > Save document): a `.tramaloom.json` file you keep. Lasting. Open it again with **Open**.
- **Library, "Yours"**: stored in this browser, for this one site address only. Pieces saved on `localhost` do not appear on the deployed site, and moving the site to another domain leaves them behind. Clearing site data, private windows, or Safari's cleanup of sites you have not visited recently can delete them. Use **Export all** in the Library for a backup, and **Import** to bring them into another browser.

Favourites and preferences (folded sections, the Help toggle) are also kept per browser.

## Good to know

- **Browsers.** A recent Chrome, Edge or Firefox, or Safari 16.4 or later. Older browsers get a notice instead of a broken page.
- **Phones and tablets.** Usable: the layer and settings panels become bottom sheets. A desktop screen is the comfortable place to work.
- **Same picture everywhere.** A document and seed produce the same shapes, positions and colors in every browser and on every machine; this is tested on every change. Pixel edges can still differ very slightly between browsers (anti-aliasing), so compare exports from the same browser when that matters.
- **Links keep settings, not images.** A share link stores your settings and seed and redraws them. If an update ever changes how an existing module draws, older links show a notice that they may look different. Tramaloom guards against this with frozen reference outputs; changes are deliberate and announced.
- **Limits.** Up to 32 layers. Some settings are heavy and slow the preview: Attractor points, Contour and Waves resolution, Circle packing attempts, many cells with Spirograph or Phyllotaxis in cell mode.
- **Mint export** writes a self-hosted `index.html`. Adapters for specific platforms (Art Blocks, fx(hash) and others) are not available yet.

## Privacy and licence

- **Privacy.** Nothing you make leaves your device unless you share it: no accounts, analytics or cookies. Opening a share link sends nothing anywhere either; the piece is decoded in your browser.
- **Your work is yours.** Images, documents and exports you make with Tramaloom belong to you; use them however you like, including commercially.
- **The code** is MIT licensed. **The palettes** are original and released as CC0.

## Learn more

- [Long-form editions and self-hosted release](docs/long-form.md): traits, rarity, census, batch export and the mint export contract.
- [For developers](docs/developers.md): run, test, layout, core concepts and deploy.
- [Determinism rules and adding a module](docs/determinism.md): what keeps every picture the same forever, and how to add a new layer type.

## History

- **Engine:** seeded PRNG with named sub-streams, the param system, the display list, SVG and Canvas2D renderers, engine versioning and frozen reference outputs.
- **Studio:** layer stack, generated settings with help, vary and lock, rendering in a Web Worker, URL state, exports, undo, shortcuts, offline PWA, mobile layout.
- **Exploration:** mutation grid, breeding, preset library, favourites, tile preview.
- **Long-form:** traits and rarity, census, contact sheet, batch export, cross-browser determinism check, self-hosted mint export, pen plotter export.
- **Modules:** 24, from Grid and Tiles to Celtic knot, Pipes, Waves, Attractor, Spiral and Ridgelines, on deterministic `dsin`/`dcos`.

## Credits

Techniques used (grid subdivision, Truchet tiling, orthogonal routing, value noise, marching squares, wave function collapse, Vogel's phyllotaxis model, Clifford and de Jong attractors, Chladni figures) are shared heritage, and every module here is written from scratch. The PRNG is sfc32 (Chris Doty-Humphrey, PractRand), seeded per the genart determinism notes. Palettes are original and released as CC0.
