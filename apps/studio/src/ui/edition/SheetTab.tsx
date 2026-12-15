import type { ArtDocument, Traits } from "@tramaloom/core";
import { computeTraits, seedSeries } from "@tramaloom/core";
import { useMemo, useState } from "react";
import { download, slug } from "../../render/export.ts";
import type { ThumbJob } from "../../render/protocol.ts";
import { useThumbnails } from "../../render/useThumbnails.ts";
import { randomHash } from "../../state/store.ts";
import { useLang } from "../../i18n/i18n.tsx";
import { errorText } from "../../i18n/errors.ts";

interface Props {
  readonly doc: ArtDocument;
  readonly hash: string;
  readonly onPick: (hash: string) => void;
  readonly notify: (msg: string) => void;
}

const field = "field";
const THUMB = 240;
// The exported sheet is a picture, not studio chrome: these stay fixed whatever the theme.
const SHEET_BACKGROUND = "#111113";
const SHEET_HASH = "#a1a1aa";
const SHEET_TRAITS = "#e4e4e7";
const traitLine = (t: Traits) => Object.values(t).map(String).join(" / ");

/** Compose the visible thumbnails into one PNG with hash and traits under each tile. */
async function exportSheet(doc: ArtDocument, urls: readonly string[], hashes: readonly string[], traits: readonly Traits[], cols: number) {
  const images = await Promise.all(urls.map(async (u) => createImageBitmap(await (await fetch(u)).blob())));
  const tw = Math.max(...images.map((b) => b.width));
  const th = Math.max(...images.map((b) => b.height));
  const pad = 16;
  const label = 40;
  const rows = Math.ceil(images.length / cols);
  const canvas = new OffscreenCanvas(cols * (tw + pad) + pad, rows * (th + label + pad) + pad);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D context unavailable");
  ctx.fillStyle = SHEET_BACKGROUND;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  images.forEach((img, i) => {
    const x = pad + (i % cols) * (tw + pad);
    const y = pad + Math.floor(i / cols) * (th + label + pad);
    ctx.drawImage(img, x + (tw - img.width) / 2, y + (th - img.height) / 2);
    ctx.fillStyle = SHEET_HASH;
    ctx.font = "12px ui-monospace, monospace";
    ctx.fillText((hashes[i] ?? "").slice(0, 16), x, y + th + 6, tw);
    ctx.fillStyle = SHEET_TRAITS;
    ctx.font = "12px ui-sans-serif, system-ui, sans-serif";
    ctx.fillText(traitLine(traits[i] ?? {}), x, y + th + 22, tw);
    img.close();
  });
  download(await canvas.convertToBlob({ type: "image/png" }), `${slug(doc.name)}_sheet_${(hashes[0] ?? "").slice(0, 10)}.png`);
}

export function SheetTab({ doc, hash, onPick, notify }: Props) {
  const { t } = useLang();
  const [n, setN] = useState(4);
  const [root, setRoot] = useState(hash);
  const hashes = useMemo(() => seedSeries(root, n * n), [root, n]);
  const jobs = useMemo((): readonly ThumbJob[] => hashes.map((h) => ({ doc, hash: h })), [doc, hashes]);
  const traits = useMemo(() => hashes.map((h) => (doc.traits?.length ? computeTraits(doc, h) : {})), [doc, hashes]);
  const { urls, fresh, busy, error } = useThumbnails(jobs, THUMB, hashes);
  const [exporting, setExporting] = useState(false);

  const save = async () => {
    const ready = urls.filter((u): u is string => u !== null);
    if (!fresh || ready.length !== urls.length) return notify(t("sheet.wait"));
    setExporting(true);
    try {
      await exportSheet(doc, ready, hashes, traits, n);
    } catch (e) {
      notify(t("sheet.failed", { error: errorText(e, t) }));
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
        <label className="flex items-center gap-1">
          {t("sheet.grid")}
          <select className={field} value={n} onChange={(e) => setN(Number(e.target.value))} aria-label={t("sheet.size")}>
            {[3, 4, 5, 6, 8].map((k) => (
              <option key={k} value={k}>
                {k} x {k}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn btn-solid" onClick={() => setRoot(randomHash())}>
          {t("sheet.new")}
        </button>
        <button type="button" className="btn btn-solid" onClick={() => setRoot(hash)}>
          {t("sheet.fromCurrent")}
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={save}
          disabled={!fresh || exporting}
        >
          {t("sheet.export")}
        </button>
        <span className="text-fg-subtle" aria-live="polite">
          {error ?? (busy ? "rendering" : "")}
        </span>
      </div>
      <p className="text-2xs text-fg-subtle">{t("sheet.about")}</p>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {hashes.map((h, i) => (
          <button
            type="button"
            key={h}
            onClick={() => onPick(h)}
            className="group flex flex-col gap-1 rounded-dialog p-1 text-left hover:bg-surface-1"
            title={t("sheet.open", { hash: h })}
          >
            <span className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-control bg-surface-1">
              {urls[i] ? (
                <img src={urls[i] ?? undefined} alt={traitLine(traits[i] ?? {}) || h} className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="text-xs text-fg-disabled">...</span>
              )}
            </span>
            <span className="font-mono text-[10px] text-fg-subtle">{h.slice(0, 10)}</span>
            {doc.traits?.length ? <span className="truncate text-[10px] text-fg-muted">{traitLine(traits[i] ?? {})}</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}
