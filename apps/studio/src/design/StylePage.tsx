import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { ChevronIcon, CopyIcon, EyeIcon, GripIcon, LinkIcon, StarIcon, TrashIcon } from "../ui/icons.tsx";
import { THREAD_COUNT, threadColor } from "./threads.ts";

/*
 * The design system on one page, for the dev server only (/design.html; never built).
 * Both themes side by side, every role and component class, motion on demand, and a panel to
 * try primitive colors live, then copy the changed lines into tokens.css.
 */

const SURFACES = ["bg-app", "surface-1", "surface-2", "surface-3", "control", "control-hover"] as const;
const TEXT = ["fg", "fg-muted", "fg-subtle", "fg-disabled", "accent-text", "warn", "danger", "success"] as const;
const FILLS = ["accent", "accent-hover", "accent-soft", "focus-ring", "selection", "mark", "warn-soft", "danger-soft", "success-soft", "line", "line-strong"] as const;
const SYNTAX = ["keyword", "string", "number", "comment", "function", "type", "property", "variable", "punctuation"] as const;
const MOTIONS = ["animate-pop", "animate-rise", "animate-spin-once", "animate-burst"] as const;
const PRIMITIVE = /^--(ink|cream|loom|coral|saffron|mint|violet)-\d+$/;

function Section({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ role, label = role }: { readonly role: string; readonly label?: string }) {
  return (
    <div className="flex items-center gap-2 text-2xs">
      <span className="swatch size-6 shrink-0" style={{ background: `var(--${role})` }} />
      <code className="text-fg-muted">--{label}</code>
    </div>
  );
}

function Motion() {
  const [runs, setRuns] = useState<Readonly<Record<string, number>>>({});
  return (
    <div className="flex flex-wrap gap-3">
      {MOTIONS.map((m) => (
        <button key={m} type="button" className="btn btn-solid" onClick={() => setRuns((r) => ({ ...r, [m]: (r[m] ?? 0) + 1 }))}>
          {/* A new key remounts the mark, which plays its animation again. */}
          <span key={runs[m] ?? 0} className={`inline-block size-3 rounded-xs bg-accent ${runs[m] ? m : ""}`} />
          {m}
        </button>
      ))}
    </div>
  );
}

function Components() {
  const [on, setOn] = useState(true);
  return (
    <>
      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn">btn</button>
          <button type="button" className="btn btn-solid">btn-solid</button>
          <button type="button" className="btn btn-primary">
            btn-primary <ChevronIcon />
          </button>
          <button type="button" className="btn btn-danger">
            <TrashIcon /> btn-danger
          </button>
          <button type="button" className="btn btn-solid" disabled>
            disabled
          </button>
          <button type="button" className="btn icon-btn" aria-label="Star">
            <StarIcon filled />
          </button>
          <button type="button" className="btn icon-btn" aria-label="Link">
            <LinkIcon />
          </button>
          <span className="divider-v" />
          <button type="button" className="btn icon-btn" aria-label="Copy">
            <CopyIcon />
          </button>
        </div>
      </Section>
      <Section title="Chips, fields, keys, badges">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="chip" aria-pressed={on} onClick={() => setOn((x) => !x)}>
            vary
          </button>
          <button type="button" className="chip">lock</button>
          <input className="field w-40" placeholder="Piece name" />
          <select className="field">
            <option>uniform</option>
            <option>gaussian</option>
          </select>
          <span className="kbd">R</span>
          <span className="kbd">Shift</span>
          <span className="badge">12%</span>
        </div>
      </Section>
      <Section title="Panel with layer threads">
        <div className="panel overflow-hidden rounded-panel border border-line">
          <div className="panel-header">
            <span className="section-title">Layers</span>
          </div>
          <ul className="p-1">
            {["Canvas", "Palette", "Grid", "Circuits", "Halftone", "Post"].map((name, i) => (
              <li
                key={name}
                aria-selected={i === 3}
                style={{ "--thread": threadColor(i) } as CSSProperties}
                className={`flex items-center gap-2 rounded-control px-2 py-1 text-xs ${i === 3 ? "bg-accent-soft text-fg" : "text-fg-muted"}`}
              >
                <span className="thread-stripe h-5" />
                <GripIcon />
                <span className="flex-1">{name}</span>
                <EyeIcon />
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section title="Menu, dialog, toast">
        <div className="flex flex-wrap items-start gap-4">
          <div role="menu" className="menu w-52">
            <button type="button" role="menuitem" className="menu-item">
              <span className="flex-1">PNG, 2000 px</span>
              <span className="kbd">S</span>
            </button>
            <button type="button" role="menuitem" className="menu-item">
              <span className="flex-1">
                SVG
                <span className="block text-2xs text-fg-subtle">Vector, for plotters and print</span>
              </span>
            </button>
            <div role="separator" className="divider my-1" />
            <button type="button" role="menuitem" className="menu-item" aria-disabled="true">
              Disabled item
            </button>
          </div>
          <div className="relative h-44 w-72 overflow-hidden rounded-panel stage">
            <div className="scrim">
              <div role="dialog" aria-label="Sample dialog" className="dialog w-56 space-y-3 text-xs">
                <p className="font-semibold">This piece runs code</p>
                <p className="text-fg-muted">It came with a link. Run it only if you trust where it came from.</p>
                <div className="flex gap-2">
                  <button type="button" className="btn btn-primary">Run code</button>
                  <button type="button" className="btn">Keep hidden</button>
                </div>
              </div>
            </div>
          </div>
          <div className="toast">Link copied</div>
        </div>
      </Section>
    </>
  );
}

function ThemeColumn({ theme }: { readonly theme: "dark" | "light" }) {
  return (
    <div data-theme={theme} className="min-w-0 flex-1 space-y-6 bg-app p-6 text-fg">
      <h1 className="text-lg font-semibold">{theme === "dark" ? "Dark" : "Light"}</h1>
      <Section title="Surfaces">
        <div className="grid grid-cols-2 gap-2">
          {SURFACES.map((r) => (
            <Swatch key={r} role={r} />
          ))}
        </div>
      </Section>
      <Section title="Text on surface-1">
        <div className="panel space-y-1 rounded-panel p-3 text-sm">
          {TEXT.map((r) => (
            <p key={r} style={{ color: `var(--${r})` }}>
              --{r}: the quick brown fox weaves a grid
            </p>
          ))}
        </div>
      </Section>
      <Section title="Fills and lines">
        <div className="grid grid-cols-2 gap-2">
          {FILLS.map((r) => (
            <Swatch key={r} role={r} />
          ))}
        </div>
      </Section>
      <Section title="Threads">
        <div className="flex gap-2">
          {Array.from({ length: THREAD_COUNT }, (_, i) => (
            <span key={i} className="swatch h-8 flex-1" style={{ background: threadColor(i) }} title={`--thread-${i + 1}`} />
          ))}
        </div>
      </Section>
      <Section title="Syntax on surface-2">
        <pre className="overflow-x-auto rounded-panel bg-surface-2 p-3 font-mono text-xs">
          {SYNTAX.map((s) => (
            <span key={s} className="block" style={{ color: `var(--syntax-${s})` }}>
              {s}
            </span>
          ))}
        </pre>
      </Section>
      <Components />
      <Section title="Motion (off under reduced motion)">
        <Motion />
      </Section>
    </div>
  );
}

/** The primitive colors as the stylesheets declare them, for the tweak panel. */
function readPrimitives(): readonly (readonly [string, string])[] {
  const found = new Map<string, string>();
  for (const sheet of Array.from(document.styleSheets)) {
    const rules = (() => {
      try {
        return Array.from(sheet.cssRules);
      } catch {
        return []; // A cross-origin sheet: not ours.
      }
    })();
    for (const rule of rules) {
      if (!(rule instanceof CSSStyleRule) || rule.selectorText !== ":root") continue;
      for (const name of Array.from(rule.style)) {
        const value = rule.style.getPropertyValue(name).trim();
        if (PRIMITIVE.test(name) && /^#[0-9a-f]{6}$/i.test(value)) found.set(name, value.toLowerCase());
      }
    }
  }
  return [...found];
}

function Tweaks() {
  const base = useMemo(readPrimitives, []);
  const [edits, setEdits] = useState<Readonly<Record<string, string>>>({});
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const root = document.documentElement.style;
    for (const [name] of base) {
      const v = edits[name];
      if (v) root.setProperty(name, v);
      else root.removeProperty(name);
    }
  }, [base, edits]);
  const changed = Object.entries(edits);
  const css = changed.map(([n, v]) => `  ${n}: ${v};`).join("\n");
  return (
    <aside className="panel panel-scroll sticky top-0 h-dvh w-64 shrink-0 overflow-y-auto border-r border-line p-4 text-xs">
      <h1 className="mb-1 text-base font-semibold">Tramaloom tokens</h1>
      <p className="mb-4 text-fg-muted">Try primitive colors live. Copy the changed lines into src/design/tokens.css.</p>
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          className="btn btn-primary"
          disabled={changed.length === 0}
          onClick={() => void navigator.clipboard.writeText(css).then(() => setCopied(true))}
        >
          {copied ? "Copied" : `Copy ${changed.length} changed`}
        </button>
        <button type="button" className="btn btn-solid" disabled={changed.length === 0} onClick={() => setEdits({})}>
          Reset
        </button>
      </div>
      <ul className="space-y-1">
        {base.map(([name, value]) => (
          <li key={name}>
            <label className="flex items-center gap-2">
              <input
                type="color"
                className="swatch size-6 cursor-pointer border-0 bg-transparent p-0"
                value={edits[name] ?? value}
                onChange={(e) => {
                  setCopied(false);
                  const v = e.target.value.toLowerCase();
                  setEdits(({ [name]: _, ...rest }) => (v === value ? rest : { ...rest, [name]: v }));
                }}
              />
              <code className={edits[name] ? "text-accent-fg" : "text-fg-muted"}>{name}</code>
            </label>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function StylePage() {
  return (
    <div className="flex min-h-dvh bg-app text-fg">
      <Tweaks />
      <main className="flex min-w-0 flex-1 max-lg:flex-col">
        <ThemeColumn theme="dark" />
        <ThemeColumn theme="light" />
      </main>
    </div>
  );
}
