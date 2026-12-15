import type { ReactNode } from "react";

/** Small stroke icons, 16px box, drawn in currentColor. Decorative: label the button, not the icon. */
function Icon({ children, size = 14 }: { readonly children: ReactNode; readonly size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export const GripIcon = () => (
  <Icon>
    <circle cx="6" cy="4" r="0.6" />
    <circle cx="10" cy="4" r="0.6" />
    <circle cx="6" cy="8" r="0.6" />
    <circle cx="10" cy="8" r="0.6" />
    <circle cx="6" cy="12" r="0.6" />
    <circle cx="10" cy="12" r="0.6" />
  </Icon>
);

export const EyeIcon = () => (
  <Icon>
    <path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8Z" />
    <circle cx="8" cy="8" r="2" />
  </Icon>
);

export const EyeOffIcon = () => (
  <Icon>
    <path d="M6.2 3.8A6.4 6.4 0 0 1 8 3.5c4.1 0 6.5 4.5 6.5 4.5a11 11 0 0 1-1.7 2.2M4.2 4.9C2.5 6.1 1.5 8 1.5 8s2.4 4.5 6.5 4.5c1.2 0 2.3-.4 3.2-.9" />
    <path d="M2 2l12 12" />
  </Icon>
);

export const UpIcon = () => (
  <Icon>
    <path d="M4 10l4-4 4 4" />
  </Icon>
);

export const DownIcon = () => (
  <Icon>
    <path d="M4 6l4 4 4-4" />
  </Icon>
);

export const CopyIcon = () => (
  <Icon>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 3.5v-.5a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v6.5a1 1 0 0 0 1 1h.5" />
  </Icon>
);

export const TrashIcon = () => (
  <Icon>
    <path d="M2.5 4.5h11M6.5 4.5V3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.5M4 4.5l.7 8.6a1 1 0 0 0 1 .9h4.6a1 1 0 0 0 1-.9l.7-8.6" />
  </Icon>
);

export const PlusIcon = () => (
  <Icon size={12}>
    <path d="M8 3v10M3 8h10" />
  </Icon>
);

export const ChevronIcon = () => (
  <Icon size={10}>
    <path d="M4 6l4 4 4-4" />
  </Icon>
);

export const ResetIcon = () => (
  <Icon size={12}>
    <path d="M3.5 8a4.5 4.5 0 1 0 1.3-3.2" />
    <path d="M3.5 2.5v2.8h2.8" />
  </Icon>
);

export const StarIcon = ({ filled = false }: { readonly filled?: boolean }) => (
  <svg width={14} height={14} viewBox="0 0 16 16" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M8 1.8l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />
  </svg>
);

/** Two chain links: copy a share link. */
export const LinkIcon = () => (
  <Icon>
    <path d="M6.8 9.2a2.6 2.6 0 0 0 3.7 0l2.2-2.2a2.6 2.6 0 0 0-3.7-3.7l-.9.9" />
    <path d="M9.2 6.8a2.6 2.6 0 0 0-3.7 0L3.3 9a2.6 2.6 0 0 0 3.7 3.7l.9-.9" />
  </Icon>
);

export const CloseIcon = () => (
  <Icon size={10}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </Icon>
);

export const PinIcon = () => (
  <Icon size={11}>
    <path d="M6 2h4M7 2v4L4.5 9h7L9 6V2M8 9v5" />
  </Icon>
);

/** Two arrows chasing round: a new random seed. */
export const RerollIcon = () => (
  <Icon>
    <path d="M13 6.5A5 5 0 0 0 3.6 5M3 9.5A5 5 0 0 0 12.4 11" />
    <path d="M13 3v3.5H9.5M3 13V9.5h3.5" />
  </Icon>
);

/** The studio's mark: the app icon's woven grid, in four of the thread colors. */
export const BrandMark = () => (
  <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="7" height="7" rx="1.5" fill="var(--thread-1)" />
    <rect x="10" y="1" width="7" height="7" rx="1.5" fill="var(--thread-2)" />
    <rect x="1" y="10" width="7" height="7" rx="1.5" fill="var(--thread-4)" />
    <rect x="10" y="10" width="7" height="7" rx="1.5" fill="var(--thread-3)" />
    <path d="M4.5 13.5h9v-9" fill="none" stroke="var(--fg)" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** The theme toggle's three states: a sun, a moon, and half of each for "follow the system". */
export const ThemeIcon = ({ choice }: { readonly choice: "system" | "light" | "dark" }) => (
  <Icon>
    {choice === "light" ? (
      <>
        <circle cx="8" cy="8" r="2.8" />
        <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" />
      </>
    ) : choice === "dark" ? (
      <path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" />
    ) : (
      <>
        <circle cx="8" cy="8" r="5.5" />
        <path d="M8 2.5v11a5.5 5.5 0 0 0 0-11z" fill="currentColor" />
      </>
    )}
  </Icon>
);
