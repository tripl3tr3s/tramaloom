import { useDialog } from "../hooks/useDialog.ts";
import { useLang } from "../i18n/i18n.tsx";
import type { MessageKey } from "../i18n/messages.ts";
import { MESSAGES } from "../i18n/messages.ts";
import { Credit } from "./Credit.tsx";
import { LangSwitch } from "./LangSwitch.tsx";

const KEY = "tramaloom.welcomed";

/** First visit in this browser. Storage that throws counts as seen, so a blocked store never nags. */
export function isFirstVisit(): boolean {
  try {
    return localStorage.getItem(KEY) === null;
  } catch {
    return false;
  }
}

function rememberWelcomed(): void {
  try {
    localStorage.setItem(KEY, "1");
  } catch {
    // Nothing to do: the card simply shows again next time.
  }
}

interface Props {
  readonly onClose: () => void;
  readonly onPresets: () => void;
}

const kbd = "kbd";

// Keys are shown as they are, or as the button names they stand for (which follow the language).
const TIPS: readonly { readonly keys: readonly (string | MessageKey)[]; readonly text: MessageKey }[] = [
  { keys: ["R", "←", "→"], text: "welcome.tipSeeds" },
  { keys: ["param.vary", "param.lock"], text: "welcome.tipVary" },
  { keys: ["M", "L"], text: "welcome.tipMutate" },
  { keys: ["toolbar.learn"], text: "welcome.tipLearn" },
  { keys: ["B", "?"], text: "welcome.tipMore" },
];

/** First-run card: four tips and a way into the presets. */
export function Welcome({ onClose, onPresets }: Props) {
  const { t } = useLang();
  const close = () => {
    rememberWelcomed();
    onClose();
  };
  const ref = useDialog<HTMLDivElement>((e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  });
  return (
    <div className="absolute inset-0 z-30 grid place-items-center overflow-auto bg-scrim p-4">
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className="w-full max-w-md animate-pop rounded-dialog border border-line-strong bg-surface-2 p-5 shadow-high outline-none"
      >
        <div className="flex items-start gap-2">
          <h2 id="welcome-title" className="flex-1 text-base font-semibold text-fg">
            {t("welcome.title")}
          </h2>
          <LangSwitch />
        </div>
        <p className="mt-1 text-xs text-fg-muted">{t("welcome.intro")}</p>
        <ul className="mt-4 flex flex-col gap-3">
          {TIPS.map((tip) => (
            <li key={tip.text} className="flex gap-3 text-xs leading-relaxed text-fg-muted">
              <span className="flex w-24 shrink-0 flex-wrap content-start gap-1">
                {tip.keys.map((k) => (
                  <kbd key={k} className={kbd}>
                    {Object.hasOwn(MESSAGES.en, k) ? t(k as MessageKey) : k}
                  </kbd>
                ))}
              </span>
              <span>{t(tip.text)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <Credit className="mr-auto" />
          <button
            type="button"
            className="btn btn-solid px-3"
            onClick={() => {
              rememberWelcomed();
              onPresets();
            }}
          >
            {t("welcome.browse")}
          </button>
          <button type="button" className="rounded-control bg-accent px-3 py-1 text-xs text-on-accent hover:bg-accent-hover" onClick={close}>
            {t("welcome.start")}
          </button>
        </div>
      </div>
    </div>
  );
}
