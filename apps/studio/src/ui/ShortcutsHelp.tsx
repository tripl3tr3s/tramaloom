import { useDialog } from "../hooks/useDialog.ts";
import { SHORTCUT_GROUPS } from "./shortcuts.ts";
import { useLang } from "../i18n/i18n.tsx";
import { Credit } from "./Credit.tsx";
import { LangSwitch } from "./LangSwitch.tsx";

interface Props {
  readonly onClose: () => void;
}

const apple = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
// Arrows as symbols read the same in every language.
const KEY_SYMBOLS: Readonly<Record<string, string>> = { Left: "←", Right: "→", Up: "↑", Down: "↓", Arrows: "← ↑ → ↓" };
const keyName = (k: string, space: string): string => (k === "Mod" ? (apple ? "Cmd" : "Ctrl") : k === "Space" ? space : (KEY_SYMBOLS[k] ?? k));

/** Cheat sheet of every shortcut. ? or Escape closes it, as does a click outside the card. */
export function ShortcutsHelp({ onClose }: Props) {
  const { t } = useLang();
  const ref = useDialog<HTMLDivElement>((e) => {
    if (e.key === "Escape" || e.key === "?") {
      e.preventDefault();
      onClose();
    }
  });
  return (
    <div className="absolute inset-0 z-30 grid place-items-center overflow-auto bg-scrim p-4" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-title"
        className="w-full max-w-2xl animate-pop rounded-dialog border border-line-strong bg-surface-2 p-4 shadow-high outline-none"
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 id="shortcuts-title" className="text-sm font-semibold text-fg">
            {t("toolbar.shortcuts")}
          </h2>
          <LangSwitch className="ml-auto mr-2" />
          <button type="button" className="btn" onClick={onClose}>
            {t("common.close")}
          </button>
        </div>
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {SHORTCUT_GROUPS.map((g) => (
            <section key={g.title}>
              <h3 className="mb-1.5 text-2xs font-semibold uppercase tracking-wider text-fg-subtle">{t(g.title)}</h3>
              <dl className="flex flex-col gap-1">
                {g.items.map((item) => (
                  <div key={item.does} className="flex items-baseline justify-between gap-3 text-xs">
                    <dt className="flex shrink-0 flex-wrap items-center gap-1">
                      {item.combos.map((combo, i) => (
                        <span key={combo.join("+")} className="flex items-center gap-0.5">
                          {i > 0 && <span className="px-0.5 text-fg-disabled">/</span>}
                          {combo.map((k) => (
                            <kbd key={k} className="rounded-control border border-line-strong bg-control px-1.5 py-px font-sans text-2xs text-fg">
                              {keyName(k, t("sc.space"))}
                            </kbd>
                          ))}
                        </span>
                      ))}
                    </dt>
                    <dd className="text-right text-fg-muted">{t(item.does)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <Credit className="mt-4 border-t border-line pt-3" />
      </div>
    </div>
  );
}
