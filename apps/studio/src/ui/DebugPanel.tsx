import type { RenderInfo } from "../render/useRenderer.ts";

const fmt = (v: unknown): string => (typeof v === "number" && !Number.isInteger(v) ? v.toFixed(3) : String(v));

export function DebugPanel({ hash, info }: { readonly hash: string; readonly info: RenderInfo }) {
  return (
    <div className="pointer-events-auto absolute bottom-3 left-3 max-h-[60%] w-72 overflow-auto rounded-dialog border border-line-strong bg-surface-1 p-3 font-mono text-[10px] text-fg-muted shadow-high">
      <div className="mb-2 break-all text-fg-muted">{hash}</div>
      <div className="mb-2 flex gap-3 text-fg-muted">
        <span>{info.ms.toFixed(1)} ms</span>
        <span>{info.cells} cells</span>
        <span>{info.items} items</span>
      </div>
      {info.error && <div className="mb-2 text-danger">{info.error}</div>}
      {info.resolved.map((l) => (
        <div key={l.id} className="mb-1.5">
          <div className="text-accent-fg">{l.id}</div>
          {Object.entries(l.values).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-2 pl-2">
              <span className="text-fg-subtle">{k}</span>
              <span>{fmt(v)}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
