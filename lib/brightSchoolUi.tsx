import type { ReactNode } from "react";

export function Container({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[92rem] px-5 sm:px-8 xl:px-12 ${className || ""}`}>{children}</div>;
}

export function Reveal({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={className}>{children}</div>;
}

export function SectionHeading({
  heading,
  align,
  variant,
  fallbackPretitle,
}: {
  heading?: { icon?: string; pretitle?: string; eyebrow?: string; title?: string; highlight?: string; suffix?: string; description?: string } | string;
  align?: string;
  variant?: string;
  fallbackPretitle?: string;
}) {
  const value: { icon?: string; pretitle?: string; eyebrow?: string; title?: string; highlight?: string; suffix?: string; description?: string } =
    heading && typeof heading === "object" ? heading : { title: typeof heading === "string" ? heading : "" };
  const pretitle = value.pretitle ?? value.eyebrow ?? fallbackPretitle;
  const left = align === "left";
  const isObject = Boolean(heading && typeof heading === "object");
  const fieldKey = (field: string) => (isObject ? `field:heading.${field}` : undefined);
  const pretitleField = value.pretitle != null ? "pretitle" : value.eyebrow != null ? "eyebrow" : "";
  return (
    <div className={left ? "text-left" : "mx-auto text-center"}>
      {pretitle ? (
        <p className="inline-flex items-center gap-2.5 rounded-full border border-[color-mix(in_srgb,var(--primary-bg,#ffb600)_55%,transparent)] bg-[color-mix(in_srgb,var(--primary-bg,#ffb600)_12%,white)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--primary-bg,#ffb600)] sm:text-sm">
          {value.icon ? <Icon name={String(value.icon)} className="size-4 shrink-0 sm:size-[1.1rem]" /> : null}
          <span data-editor-inline-format-key={pretitleField ? fieldKey(pretitleField) : undefined}>{pretitle}</span>
        </p>
      ) : null}
      <h2
        className={`mt-2.5 text-balance font-[family-name:var(--font-heading,serif)] text-[clamp(2.05rem,3.35vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.028em] text-[var(--color-navy,#0a2952)] ${left ? "max-w-[36rem]" : ""} ${variant === "symbol" ? "sm:text-[clamp(2.65rem,4.4vw,4.05rem)]" : ""}`}
      >
        {value.title ? <span data-editor-inline-format-key={fieldKey("title")}>{value.title}</span> : null}{" "}
        {value.highlight ? <span data-editor-inline-format-key={fieldKey("highlight")} className="text-[var(--color-amber-ink,#b45309)]">{value.highlight}</span> : null}{" "}
        {value.suffix ? <span data-editor-inline-format-key={fieldKey("suffix")}>{value.suffix}</span> : null}
      </h2>
      {value.description ? (
        <p data-editor-inline-format-key={fieldKey("description")} className={`mt-3 max-w-[46rem] text-pretty text-sm leading-relaxed text-slate-600 sm:text-base ${left ? "" : "mx-auto"}`}>{value.description}</p>
      ) : null}
    </div>
  );
}

/** Keep mailto/tel links in step with the visible contact value. */
export function brightContactHref(href: unknown, value: unknown) {
  const link = String(href ?? "").trim();
  const text = String(value ?? "").trim();
  if (/^mailto:/i.test(link) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return `mailto:${text}`;
  if (/^tel:/i.test(link) && /^\+?[\d\s().-]{6,}$/.test(text)) return `tel:${text.replace(/[^\d+]/g, "")}`;
  return link;
}

export const BRIGHT_SCHOOL_ICONS = [
  { value: "cap", label: "Graduation cap" },
  { value: "book", label: "Book" },
  { value: "blocks", label: "Blocks" },
  { value: "calculator", label: "Calculator" },
  { value: "flask", label: "Science" },
  { value: "monitor", label: "Computer" },
  { value: "laptop", label: "Laptop" },
  { value: "ball", label: "Sports" },
  { value: "bus", label: "Bus" },
  { value: "teachers", label: "People" },
  { value: "target", label: "Target" },
  { value: "eye", label: "Vision" },
  { value: "star", label: "Star" },
  { value: "camera", label: "Camera" },
  { value: "quote", label: "Quote" },
  { value: "pin", label: "Location" },
  { value: "phone", label: "Phone" },
  { value: "mail", label: "Email" },
] as const;

export const BRIGHT_SCHOOL_CONTACT_ICONS = [
  { value: "pin", label: "Location" },
  { value: "phone", label: "Phone" },
  { value: "mail", label: "Email" },
] as const;

export const BRIGHT_SCHOOL_SOCIAL_ICONS = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "linkedin", label: "LinkedIn" },
] as const;

export const isBrightSchoolIcon = (value: unknown) => {
  const key = String(value ?? "").trim().toLowerCase();
  return (
    key === "school" ||
    key === "users" ||
    BRIGHT_SCHOOL_ICONS.some((icon) => icon.value === key) ||
    BRIGHT_SCHOOL_SOCIAL_ICONS.some((icon) => icon.value === key)
  );
};

function Svg({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {children}
    </svg>
  );
}

export function Icon({ name, className }: { name?: string; className?: string }) {
  const key = String(name || "").toLowerCase();
  if (key === "close" || key === "x") return <Svg className={className}><path d="M6 6l12 12M18 6L6 18" /></Svg>;
  if (key === "menu") return <Svg className={className}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>;
  if (key === "phone") return <Svg className={className}><path d="M6 4h3l2 5-2 1a12 12 0 006 6l1-2 5 2v3a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-2z" /></Svg>;
  if (key === "mail") return <Svg className={className}><path d="M4 6h16v12H4z" /><path d="M4 7l8 6 8-6" /></Svg>;
  if (key === "pin") return <Svg className={className}><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></Svg>;
  if (key.includes("left") || key === "arrow-left") return <Svg className={className}><path d="M15 6l-6 6 6 6" /></Svg>;
  if (key.includes("right") || key === "arrow-right") return <Svg className={className}><path d="M9 6l6 6-6 6" /></Svg>;
  if (key.includes("down")) return <Svg className={className}><path d="M6 9l6 6 6-6" /></Svg>;
  if (key === "eye") return <Svg className={className}><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="2.5" /></Svg>;
  if (key === "star") return <Svg className={className}><path d="M12 3l2.6 5.6L21 9.2l-4.5 4.2L17.6 20 12 17l-5.6 3 1.1-6.6L3 9.2l6.4-.6z" fill="currentColor" stroke="none" /></Svg>;
  if (key === "quote") return <Svg className={className}><path d="M7 17c-2.2 0-4-1.6-4-4.2C3 8.6 6.2 5.4 10 5v2.2C8 7.6 6.6 9 6.4 11c.3-.2.8-.3 1.3-.3 1.6 0 2.8 1.2 2.8 3.1S9.3 17 7 17zm10 0c-2.2 0-4-1.6-4-4.2 0-4.2 3.2-7.4 7-7.8v2.2c-2 .4-3.4 1.8-3.6 3.8.3-.2.8-.3 1.3-.3 1.6 0 2.8 1.2 2.8 3.1S18.3 17 17 17z" fill="currentColor" stroke="none" /></Svg>;
  if (key === "book") return <Svg className={className}><path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z" /><path d="M4 5.5A2.5 2.5 0 016.5 8H20" /></Svg>;
  if (key === "cap" || key === "school") return <Svg className={className}><path d="M3 10l9-5 9 5-9 5z" /><path d="M7 12v4c0 1 2.2 3 5 3s5-2 5-3v-4" /></Svg>;
  if (key === "blocks") return <Svg className={className}><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></Svg>;
  if (key === "monitor" || key === "laptop") return <Svg className={className}><path d="M4 5h16v10H4z" /><path d="M8 19h8M12 15v4" /></Svg>;
  if (key === "flask") return <Svg className={className}><path d="M9 3h6M10 3v6L5 19a2 2 0 001.8 3h10.4A2 2 0 0019 19l-5-10V3" /></Svg>;
  if (key === "bus") return <Svg className={className}><path d="M5 4h14v12H5z" /><path d="M5 12h14M7 20v-2M17 20v-2" /><circle cx="8" cy="16" r="1" /><circle cx="16" cy="16" r="1" /></Svg>;
  if (key === "calculator") return <Svg className={className}><path d="M7 3h10v18H7z" /><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" /></Svg>;
  if (key === "camera") return <Svg className={className}><path d="M4 8h3l2-2h6l2 2h3v10H4z" /><circle cx="12" cy="13" r="3" /></Svg>;
  if (key === "teachers" || key === "users") return <Svg className={className}><path d="M16 19v-1a3 3 0 00-3-3H7a3 3 0 00-3 3v1" /><circle cx="10" cy="8" r="3" /><path d="M20 19v-1a3 3 0 00-2.2-2.9M16 5.1a3 3 0 010 5.8" /></Svg>;
  if (key === "target") return <Svg className={className}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="1" /></Svg>;
  if (key === "ball") return <Svg className={className}><circle cx="12" cy="12" r="8" /><path d="M12 4c2 2.5 2 13.5 0 16M4 12c2.5-2 13.5-2 16 0" /></Svg>;
  if (key === "facebook") return <Svg className={className}><path d="M14 8h3V4h-3c-2.2 0-4 1.8-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8c0-.6.4-1 1-1z" fill="currentColor" stroke="none" /></Svg>;
  if (key === "instagram") return <Svg className={className}><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></Svg>;
  if (key === "linkedin") return <Svg className={className}><path d="M6 9v10M6 5.5v.5M10 19v-6a2 2 0 114 0v6M14 13v6" /></Svg>;
  if (key === "youtube") return <Svg className={className}><rect x="3" y="7" width="18" height="12" rx="3" /><path d="M11 10.5v5l4-2.5z" fill="currentColor" /></Svg>;
  return <Svg className={className}><circle cx="12" cy="12" r="8" /></Svg>;
}
