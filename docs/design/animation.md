# Design: deterministic animation

Status: proposal, no code yet. Review this before any implementation PR.

## Goal

Let a module draw a piece that moves (wires growing, pulses travelling along them) while keeping Tramaloom's promise: a document and a seed draw the same picture forever, in every browser. A frame of an animation must be as reproducible as a still is today.

Out of scope for the first version: animation in minted pieces, audio, interaction, physics that carries state from frame to frame.

## The rule everything rests on

> When no time is passed, every module draws exactly what it draws today.

That holds even for a layer whose animation setting is switched on. So `golden.json`, traits, the census, thumbnails, SVG and plotter export, share links and minted pieces are unchanged by construction, and `ENGINE_VERSION` stays 1. Only callers that ask for a frame ever see motion.

## Core: time as an integer frame

```ts
// packages/core/src/modules/types.ts
export interface FrameTime {
  /** 0-based frame index. */
  readonly frame: number;
  /** Frames in one loop (or in the whole clip, for motions that do not loop). */
  readonly frames: number;
}

export interface ModuleContext {
  readonly rng: (label: string) => Rng;
  readonly script?: LayerScript;
  /** Present only when a caller asks for a frame. Absent means "draw the still". */
  readonly time?: FrameTime;
}

// packages/core/src/document.ts
export function generate(doc, hash, registry = defaultRegistry, time?: FrameTime): Output;
```

- `frame` and `frames` are integers, validated by `generate` (`0 <= frame`, `1 <= frames <= 1200`). A module computes `t = frame / frames` with one exact division, never by adding `dt` frame after frame.
- `resolveDocument` (streams `${layer}/param/${name}`) never sees `time`, so settings and traits cannot depend on the frame.
- `generate(doc, hash)` and `generate(doc, hash, registry, undefined)` must return byte-identical display lists; a test checks it for every preset.

## How a module opts in

1. It adds a `motion` param whose default is `"none"`, for example Circuits: `motion: enum ["none", "grow", "pulse"]`, plus settings that only show for that motion (`showIf`), such as `pulses`, `pulseLength`, `speed` (integer laps per loop).
2. It declares `animates: true` on its `ModuleDef`, so the studio knows to offer playback.
3. In `apply`, motion code runs only when `ctx.time` is present **and** `motion !== "none"`. Otherwise it returns exactly today's items.
4. Randomness for motion comes from **new** stream names (for example `motion/<wire id>`), drawn a fixed number of times per element, never per frame. Existing streams are not touched, so no existing output moves.

## The document

An optional field, validated at the studio boundary (`apps/studio/src/state/schema.ts`) and carried in share links:

```ts
readonly animation?: { readonly frames: number; readonly fps: 12 | 24 | 30 | 60 };
```

Documents without it are still pictures. The field holds playback length and speed only; how things move lives in module params, so mutation, breeding, vary and lock work on motion like on any other setting.

## First candidate: Circuits

Circuits already builds each wire as a path through routing nodes (`packages/core/src/modules/circuits.ts`). Two motions:

- **grow**: each wire draws a prefix of its polyline, cut at arc length `L * clamp((t - delay) / span, 0, 1)`, with `delay` drawn once per wire from `ctx.rng("motion/" + wire.id)`. A terminal appears when its end is reached. Growth does not loop: it plays and then holds, so the clip length is the growth time plus a hold.
- **pulse**: `pulses` dots (or short bright segments) travel along each wire at phase `(t * speed + offset) mod 1`, with `offset` from the same stream. With an integer `speed`, frame `frames` equals frame 0, so the loop has no seam.

Arithmetic stays inside the allowed set: lengths with `Math.sqrt`, easing with the polynomial `3x^2 - 2x^3` written as multiplications, never `**`, `Math.pow` or `Math.sin`. Corner shaping (`shapeCorners`) runs on the full path first, then the prefix is cut, so a growing wire follows exactly the curve of the finished one.

## Studio

- **Preview:** a small transport under the canvas (play/pause, frame scrubber, loop length, fps) shown only when an enabled layer has `animates` and a motion other than `none`. The render worker gets `{ doc, hash, frame, frames }` and draws that frame.
- **Clock:** `requestAnimationFrame` only decides **which integer frame to ask for next** (`Math.floor(elapsed * fps) % frames`). If drawing falls behind, frames are skipped, never blended. No clock value ever reaches `packages/core`.
- **Cost:** each frame calls `generate` again; it is pure. Measure first. If it is too slow for some module, cache the time-free scene per document and hash and let the module redraw only its moving items.
- **Static views stay still:** thumbnails, the mutation grid, favourites, the contact sheet and census never pass a time.

## Export

- **Frames are stepped, not recorded:** frame `0` to `frames - 1`, each drawn with the fixed `dt = 1 / fps`, regardless of how long a frame takes to draw. Wall-clock time is never involved.
- **v1: PNG sequence** in a zip, through the existing `render/zip.ts` and the tools worker. Works in every browser; any video tool can assemble it.
- **v2: WebM** with WebCodecs `VideoEncoder` and explicit timestamps (`frame * 1_000_000 / fps` microseconds), muxed by a small MIT library added to the studio only, never to core. `MediaRecorder` is ruled out because it records in real time and drops frames under load.
- **Plotter and SVG:** draw the still (no time): fully grown wires, no pulses. A plotter cannot draw motion.
- **Mint:** still only in the first version. Animated mints need their own design: the player's size budget (`packages/runtime/test/assemble.test.ts`, under 80 KB per minted page), what `genart:done` means for a moving piece, and a capture frame for platforms.

## Testing

- Unit: `generate` without time equals today for every preset (the golden test already covers it) and equals `generate(..., undefined)` byte for byte.
- Unit: for an animated Circuits document, frame 0 and frame `frames` are identical for `pulse`; for `grow`, the last frame equals the still.
- Golden: **new entries only**, for Circuits with each motion at frames 0, a middle frame and the last frame. Existing entries never change.
- Cross-browser: new `checkCases` with a frame, so `e2e/determinism.spec.ts` compares animated display lists across Node, Chromium, Firefox and WebKit.

## Where this touches the determinism rules

1. **A clock in the studio.** Playback needs one. It is allowed because it stays in `apps/studio` and only picks an integer frame. Review every change for a `performance.now` value flowing into `generate`.
2. **Accumulated time drifts.** `t += dt` gives different floats after many frames on different paths. Always `frame / frames`.
3. **Per-frame randomness.** Drawing random values per frame would make frame k depend on how many frames were drawn before it. All motion randomness is drawn once per element from its own stream.
4. **Easing functions.** The usual ones use `pow`, `exp` or `sin`. Use polynomials, or `dsin`/`dcos` from `math/trig.ts`.
5. **Script layers.** They would receive `ctx.time` too. The editor's math warnings already apply; a lesson about time would need to say the same.

## Implementation order (each its own PR)

1. Core: `FrameTime`, the optional `generate` argument, `animates` on `ModuleDef`, the equality tests. No module uses it yet.
2. Circuits: `motion` param with `grow` and `pulse`, new golden entries, new check cases.
3. Studio: document field and schema, transport, worker protocol, playback.
4. Export: PNG sequence. Then WebM as a separate PR.
