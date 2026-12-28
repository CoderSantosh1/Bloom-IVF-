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
        <p className="inline-flex items-center gap-2.5 rounded-full border border-[color-mix(in_srgb,var(--primary-bg,#2aa8a5)_45%,transparent)] bg-[color-mix(in_srgb,var(--primary-bg,#2aa8a5)_11%,white)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-gold-heading,#117876)] sm:text-sm">
          {value.icon ? <Icon name={String(value.icon)} className="size-4 shrink-0 sm:size-[1.1rem]" /> : null}
          <span data-editor-inline-format-key={pretitleField ? fieldKey(pretitleField) : undefined}>{pretitle}</span>
        </p>
      ) : null}
      <h2
        className={`mt-2.5 text-balance font-[family-name:var(--font-heading,serif)] text-[clamp(2.05rem,3.35vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.025em] text-[var(--color-navy,#0c2f3a)] ${left ? "max-w-[36rem]" : ""} ${variant === "symbol" ? "sm:text-[clamp(2.65rem,4.4vw,4.05rem)]" : ""}`}
      >
        {value.title ? <span data-editor-inline-format-key={fieldKey("title")}>{value.title}</span> : null}{" "}
        {value.highlight ? <span data-editor-inline-format-key={fieldKey("highlight")} className="text-[var(--color-amber-ink,#a84b63)]">{value.highlight}</span> : null}{" "}
        {value.suffix ? <span data-editor-inline-format-key={fieldKey("suffix")}>{value.suffix}</span> : null}
      </h2>
      {value.description ? (
        <p data-editor-inline-format-key={fieldKey("description")} className={`mt-3 max-w-[46rem] text-pretty text-sm leading-relaxed text-[var(--color-text-light,#4f646c)] sm:text-base ${left ? "" : "mx-auto"}`}>{value.description}</p>
      ) : null}
    </div>
  );
}

/** Keep mailto/tel links in step with the visible contact value. */
export function bloomContactHref(href: unknown, value: unknown) {
  const link = String(href ?? "").trim();
  const text = String(value ?? "").trim();
  if (/^mailto:/i.test(link) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return `mailto:${text}`;
  if (/^tel:/i.test(link) && /^\+?[\d\s().-]{6,}$/.test(text)) return `tel:${text.replace(/[^\d+]/g, "")}`;
  return link;
}

export const BLOOM_IVF_ICONS = [
  { value: "heart", label: "Fertility Care" },
  { value: "baby", label: "Newborn" },
  { value: "microscope", label: "Embryology" },
  { value: "dna", label: "Genetics" },
  { value: "snowflake", label: "Cryopreservation" },
  { value: "stethoscope", label: "Specialist" },
  { value: "shield", label: "Safe Care" },
  { value: "sparkles", label: "Hope & Wellness" },
  { value: "clinic", label: "Clinic" },
  { value: "calendar", label: "Appointments" },
  { value: "award", label: "Excellence" },
  { value: "flask", label: "Laboratory" },
  { value: "monitor", label: "Ultrasound" },
  { value: "users", label: "Specialists" },
  { value: "target", label: "Mission" },
  { value: "eye", label: "Vision" },
  { value: "star", label: "Star" },
  { value: "camera", label: "Gallery" },
  { value: "quote", label: "Quote" },
  { value: "pin", label: "Location" },
  { value: "phone", label: "Phone" },
  { value: "mail", label: "Email" },
] as const;

export const BLOOM_IVF_CONTACT_ICONS = [
  { value: "pin", label: "Location" },
  { value: "phone", label: "Phone" },
  { value: "mail", label: "Email" },
] as const;

export const BLOOM_IVF_SOCIAL_ICONS = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "linkedin", label: "LinkedIn" },
] as const;

export const isBloomIvfIcon = (value: unknown) => {
  const key = String(value ?? "").trim().toLowerCase();
  return (
    key === "school" ||
    key === "cap" ||
    key === "teachers" ||
    key === "book" ||
    BLOOM_IVF_ICONS.some((icon) => icon.value === key) ||
    BLOOM_IVF_SOCIAL_ICONS.some((icon) => icon.value === key)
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
  if (key === "heart") return <Svg className={className}><path d="M12 20s-7.5-4.7-9.2-9C1.4 7.3 3.9 4.5 7 4.5c2 0 3.7 1.1 5 2.9 1.3-1.8 3-2.9 5-2.9 3.1 0 5.6 2.8 4.2 6.5-1.7 4.3-9.2 9-9.2 9z" /></Svg>;
  if (key === "baby") return <Svg className={className}><circle cx="12" cy="12" r="9" /><path d="M9 10h.01M15 10h.01M9.5 14.5c.8 1 1.6 1.5 2.5 1.5s1.7-.5 2.5-1.5" /><path d="M12 3c-1.5 1-1.5 2.5 0 3" /></Svg>;
  if (key === "microscope") return <Svg className={className}><path d="M6 18h12M9 18v-3M10 3l4 4-5 5-4-4z" /><path d="M12 10l4 4a4 4 0 01-2 6" /><path d="M7 13h5" /></Svg>;
  if (key === "dna") return <Svg className={className}><path d="M7 3c0 5 10 5 10 10s-10 5-10 8" /><path d="M17 3c0 5-10 5-10 10s10 5 10 8" /><path d="M8.5 7h7M8.5 17h7M10 12h4" /></Svg>;
  if (key === "snowflake") return <Svg className={className}><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" /><path d="M12 3l-2 2m2-2l2 2M12 21l-2-2m2 2l2-2" /></Svg>;
  if (key === "stethoscope") return <Svg className={className}><path d="M6 4v5a4 4 0 008 0V4" /><path d="M5 4h2M13 4h2M10 13v2a5 5 0 0010 0v-3" /><circle cx="20" cy="10" r="2" /></Svg>;
  if (key === "shield") return <Svg className={className}><path d="M12 3l8 3v6c0 4.5-3.4 7.7-8 9-4.6-1.3-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></Svg>;
  if (key === "sparkles") return <Svg className={className}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" /></Svg>;
  if (key === "clinic" || key === "school") return <Svg className={className}><path d="M4 21V7l8-4 8 4v14" /><path d="M2 21h20M9 21v-5h6v5M12 8v4M10 10h4" /></Svg>;
  if (key === "calendar") return <Svg className={className}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></Svg>;
  if (key === "award") return <Svg className={className}><circle cx="12" cy="9" r="6" /><path d="M8.5 14l-1.5 7 5-2.5 5 2.5-1.5-7" /></Svg>;
  if (key === "book") return <Svg className={className}><path d="M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z" /><path d="M4 5.5A2.5 2.5 0 016.5 8H20" /></Svg>;
  if (key === "cap") return <Svg className={className}><path d="M12 3l2.4 5.4L20 10l-4.2 3.8L17 20l-5-3-5 3 1.2-6.2L4 10l5.6-1.6L12 3z" /></Svg>;
  if (key === "blocks") return <Svg className={className}><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></Svg>;
  if (key === "monitor" || key === "laptop") return <Svg className={className}><path d="M4 5h16v10H4z" /><path d="M8 19h8M12 15v4" /><path d="M7 10h2l1.5-2.5 2 5L14 10h3" /></Svg>;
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
