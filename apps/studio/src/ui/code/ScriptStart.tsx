import type { LayerScript } from "@tramaloom/core";
import { defaultRegistry, getModule, SCRIPT_API } from "@tramaloom/core";
import { useState } from "react";
import { useDialog } from "../../hooks/useDialog.ts";
import { useLang } from "../../i18n/i18n.tsx";
import { parseScriptParams } from "../../state/schema.ts";
import { loadModuleSource } from "./moduleSource.ts";
import { remixLabel, remixSource } from "./remix.ts";
import { REMIXABLE } from "./remixLayer.ts";
import { blankScript, starterScript } from "./starter.ts";
import { errorText } from "../../i18n/errors.ts";
import { useCoreText } from "../../i18n/coreText.ts";

interface Props {
  /** Adds a script layer with this code. */
  readonly onCreate: (script: LayerScript) => void;
  readonly onLearn: () => void;
  readonly onClose: () => void;
}

const card = "flex w-full flex-col items-start gap-0.5 rounded-panel border border-line p-3 text-left hover:border-accent hover:bg-control focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus disabled:opacity-40";

/** Where a new script layer starts: an example, a blank layer, a built-in layer's code, or the lessons. */
export function ScriptStart({ onCreate, onLearn, onClose }: Props) {
  const { lang, t } = useLang();
  const ct = useCoreText();
  const [view, setView] = useState<"choices" | "builtins">("choices");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ref = useDialog<HTMLDivElement>((e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (view === "builtins") setView("choices");
      else onClose();
    }
  });

  /** A built-in module's own code as a new script layer, with its default settings. */
  const fromBuiltIn = async (id: string) => {
    const def = getModule(defaultRegistry, id);
    if (!def) return;
    setBusy(id);
    setError(null);
    try {
      const source = await loadModuleSource(id);
      if (!source) throw new Error(t("code.none"));
      const params = parseScriptParams(JSON.parse(JSON.stringify(def.params)));
      if (!params.ok) throw new Error(params.error);
      const label = ct.moduleLabel(id, def.label);
      onCreate({ api: SCRIPT_API, label: remixLabel(label, lang), code: remixSource(source, id, label, lang), params: params.params });
    } catch (err) {
      setError(t("code.remixFailed", { label: ct.moduleLabel(id, def.label), error: errorText(err, t) }));
      setBusy(null);
    }
  };

  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-scrim p-4 max-md:fixed max-md:p-0" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="script-start-title"
        lang={lang}
        className="flex max-h-full w-full max-w-xl flex-col animate-pop rounded-dialog border border-line-strong bg-surface-2 text-xs text-fg-muted shadow-high outline-none max-md:h-full max-md:rounded-none max-md:border-0"
      >
        <div className="flex items-center gap-2 px-4 pt-4">
          <h2 id="script-start-title" className="flex-1 text-sm font-semibold text-fg">
            {view === "choices" ? t("start.title") : t("start.builtinTitle")}
          </h2>
          {view === "builtins" && (
            <button type="button" className="btn" onClick={() => setView("choices")}>
              {t("lessons.back")}
            </button>
          )}
          <button type="button" className="btn" onClick={onClose}>
            {t("common.close")}
          </button>
        </div>
        <p className="px-4 pt-1 leading-relaxed text-fg-muted">{view === "choices" ? t("start.intro") : t("start.builtinIntro")}</p>
        <div className="panel-scroll min-h-0 flex-1 overflow-y-auto p-4">
          {view === "choices" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <button type="button" className={card} onClick={onLearn}>
                <span className="font-semibold text-fg">{t("start.learn")}</span>
                <span className="leading-snug text-fg-muted">{t("start.learnDesc")}</span>
              </button>
              <button type="button" className={card} onClick={() => setView("builtins")}>
                <span className="font-semibold text-fg">{t("start.builtin")}</span>
                <span className="leading-snug text-fg-muted">{t("start.builtinDesc")}</span>
              </button>
              <button type="button" className={card} onClick={() => onCreate(starterScript(lang))}>
                <span className="font-semibold text-fg">{t("start.rings")}</span>
                <span className="leading-snug text-fg-muted">{t("start.ringsDesc")}</span>
              </button>
              <button type="button" className={card} onClick={() => onCreate(blankScript(lang))}>
                <span className="font-semibold text-fg">{t("start.blank")}</span>
                <span className="leading-snug text-fg-muted">{t("start.blankDesc")}</span>
              </button>
            </div>
          ) : (
            <ul className="grid gap-2 sm:grid-cols-2">
              {[...REMIXABLE].map((id) => {
                const def = getModule(defaultRegistry, id);
                if (!def) return null;
                return (
                  <li key={id}>
                    <button type="button" className={card} disabled={busy !== null} onClick={() => void fromBuiltIn(id)}>
                      <span className="font-semibold text-fg">{ct.moduleLabel(id, def.label)}</span>
                      <span className="leading-snug text-fg-muted">{ct.moduleDescription(id, def.description)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {error && <p className="mt-3 text-danger">{error}</p>}
        </div>
      </div>
    </div>
  );
}
