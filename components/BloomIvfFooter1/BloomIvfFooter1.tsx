import { mapThemeUploadAssetsInData } from "../../../lib/bloomIvfAssets";
function tfChromeStyle(data: any, prefix: string): Record<string, string> {
  const d = data || {};
  const style: Record<string, string> = {};
  const bg = d[prefix + "BackgroundColor"];
  const gradient = d[prefix + "GradientColor"];
  if (d[prefix + "BackgroundType"] === "gradient" && bg && gradient) style.background = `linear-gradient(135deg, ${bg}, ${gradient})`;
  else if (bg) style.background = bg;
  if (d[prefix + "TextColor"]) style.color = d[prefix + "TextColor"];
  return style;
}

function Image({ src, alt, className, fill, ...rest }: { src?: unknown; alt?: string; className?: string; fill?: boolean; [key: string]: unknown }) {
  const imageSrc = typeof src === "string" ? src : "";
  if (!imageSrc) return null;
  const imgProps = { ...rest } as Record<string, unknown>;
  for (const key of ["width", "height", "sizes", "priority", "unoptimized", "placeholder", "blurDataURL", "quality", "loader", "onLoadingComplete", "overrideSrc"]) delete imgProps[key];
  return <img src={imageSrc} alt={alt || ""} className={(fill ? "absolute inset-0 h-full w-full " : "") + (className || "")} {...imgProps} />;
}

function landingSectionHref(url) {
  const raw = String(url ?? "").trim();
  if (!raw || raw === "#") return "#home";
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
  if (raw.startsWith("#")) return raw.toLowerCase().startsWith("#page-") ? "#" + raw.slice(6) : raw;
  const mapped = toLestowHref(raw);
  return typeof mapped === "string" && mapped.startsWith("#page-") ? "#" + mapped.slice(6) : mapped;
}

import { toLestowHref } from "../../../lib/lexoraPreview";
type Photo = { src: string; alt: string }

type Link = { name: string; href: string }

type IconName =
  | "arrow-left" | "arrow-right" | "ball" | "blocks" | "book" | "bus"
  | "calculator" | "camera" | "cap" | "chevron-down" | "chevron-left"
  | "chevron-right" | "close" | "eye" | "facebook" | "flask" | "instagram"
  | "laptop" | "linkedin" | "mail" | "menu" | "monitor" | "phone" | "pin"
  | "quote" | "school" | "star" | "target" | "teachers" | "youtube"

type ContactLink = { label: string; value: string; icon: IconName; href: string }

type FooterContent = {
  logo: Photo;
  description: string;
  quickLinksLabel: string;
  quickLinks: Link[];
  contactLabel: string;
  items: ContactLink[];
  socialLabel: string;
  copyrightText: string;
}

type HeaderContent = {
  logo: Photo;
  name: string;
  subtitle: string;
  links: Link[];
  action: Link;
  navigationLabel: string;
  openMenu: string;
  closeMenu: string;
  skipLabel: string;
}

type SocialLink = { name: string; icon: IconName; href?: string }

type TopbarContent = { items: ContactLink[]; socialLabel: string; social: SocialLink[] }

import { Container, Icon, bloomContactHref } from "../../../lib/bloomIvfUi";

const socialColors: Partial<Record<SocialLink["icon"], string>> = {
  facebook: "bg-[#087af0]",
  instagram: "bg-linear-to-tr from-[#ffca38] via-[#e70078] to-[#8635f2]",
  youtube: "bg-[#e90019]",
  linkedin: "bg-[#086da7]",
};

const defaultSocialUrls: Record<string, string> = {
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  linkedin: "https://linkedin.com",
};

function SocialIcons({ links }: { links: SocialLink[] }) {
  return (
    <ul className="flex items-center gap-2.5">
      {links.map(({ name, icon, href }, index) => {
        const classes = `grid size-6 place-items-center rounded-full text-white ${socialColors[icon] ?? "bg-slate-700"}`;
        const symbol = <Icon name={icon} className="size-[0.95rem]" />;
        const targetUrl = href || defaultSocialUrls[icon] || "#";
        return (
          <li key={index}>
            <a
              href={landingSectionHref(targetUrl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className={`${classes} transition-all duration-200 hover:scale-110 hover:brightness-125 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
            >
              {symbol}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Topbar({ content }: { content: TopbarContent }) {
  return (
    <div className="bg-[#0a2630] text-white">
      <div className="mx-auto flex min-h-9 max-w-[92rem] items-center justify-between gap-3 px-5 sm:px-8 xl:px-12">
        <ul className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 py-1 sm:gap-x-5 xl:gap-x-7">
          {content.items.map(({ label, value, href, icon }, index) => (
            <li key={index} className={icon === "pin" ? "hidden sm:block" : ""}>
              <a href={landingSectionHref(href)} className="flex items-center gap-1.5 rounded-sm text-[0.69rem] font-medium whitespace-nowrap hover:text-[var(--color-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:gap-2 sm:text-xs lg:text-sm">
                <Icon name={icon} className="size-3.5 shrink-0 text-[var(--color-gold)] sm:size-4" />
                {value}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <span className="text-xs font-medium lg:text-sm">{content.socialLabel}</span>
          <SocialIcons links={content.social} />
        </div>
      </div>
    </div>
  );
}

export default function BloomIvfFooter1({ data = {} }) {
  data = mapThemeUploadAssetsInData(data);
  const brand = data.brand && typeof data.brand === "object" ? data.brand : { name: "", subtitle: "", links: [] };
  const socialRaw = Array.isArray(data.socialLinks) ? data.socialLinks : Array.isArray(data.social) ? data.social : null;
  const social = (socialRaw ?? [
    { icon: "facebook", name: "Facebook", href: "https://facebook.com" },
    { icon: "instagram", name: "Instagram", href: "https://instagram.com" },
    { icon: "youtube", name: "YouTube", href: "https://youtube.com" },
    { icon: "linkedin", name: "LinkedIn", href: "https://linkedin.com" },
  ]).map((item) => {
    const record = item && typeof item === "object" ? item : {};
    const raw = String(record.icon || record.label || record.platform || "facebook").toLowerCase().replace(/^fa6?/, "");
    const icon = raw.startsWith("facebook") ? "facebook" : raw.startsWith("linkedin") ? "linkedin" : raw;
    return {
      icon,
      name: String(record.name || record.label || icon),
      href: String(record.url || record.href || ""),
    };
  });
  const logoSrc = data.logo != null ? (typeof data.logo === "string" ? data.logo : data.logo?.src || "") : (typeof data.logoImage === "string" ? data.logoImage : "");
  const logoAlt = data.logoAlt || (data.logo && typeof data.logo === "object" ? data.logo.alt : "") || "";
  const quickLinks = Array.isArray(data.quickLinks) ? data.quickLinks : [];
  const contactItems = Array.isArray(data.items) ? data.items : [];
  const copyright = String(data.copyrightText ?? "").replace(/\s*[|•·-]?\s*Powered by Lestow\.?/gi, "").trim();
  const textColor = data.footerTextColor ? { color: data.footerTextColor } : undefined;
  const titleClass = "mb-4 text-lg font-bold after:mt-2 after:block after:h-[3px] after:w-12 after:bg-[var(--color-gold)]";
  const columnClass = "lg:border-l lg:border-white/20 lg:pl-7 xl:pl-9";

  return (
    <footer className="bg-[#082029] text-white" style={tfChromeStyle(data, "footer")}>
      <Container className="grid gap-8 py-11 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.82fr_1.3fr_0.68fr] lg:gap-6 lg:py-14">
        <div>
          <a href={landingSectionHref(brand.links?.[0]?.href ?? "/")} className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-gold)]">
            <Image src={logoSrc} alt={logoAlt} width={90} height={77} className="h-auto w-[4.25rem] shrink-0 xl:w-[4.75rem]" data-editor-media data-editor-media-type="image" data-editor-media-src={logoSrc} data-editor-media-role="logo" data-editor-media-overlay="show" />
            {brand.name || brand.subtitle ? (
              <span className="border-l border-[var(--color-gold)] pl-3 text-[1.35rem] leading-[1.04] font-extrabold tracking-[-0.03em] xl:text-[1.7rem]">
                <span className="block">{brand.name}</span>
                <span className="block text-[0.79em] leading-[1.2]">{brand.subtitle}</span>
              </span>
            ) : null}
          </a>
          <p data-editor-inline-format-key="field:description" style={textColor} className="mt-4 max-w-[24rem] text-sm leading-relaxed text-white/85 lg:text-[0.94rem]">{data.description}</p>
        </div>
        <nav aria-label={data.quickLinksLabel} className={columnClass}>
          <h2 data-editor-inline-format-key="field:quickLinksLabel" style={textColor} className={titleClass}>{data.quickLinksLabel}</h2>
          <ul className="space-y-1.5">
            {quickLinks.map((link, index) => {
              const field = link?.name != null ? "name" : "label";
              return (
                <li key={index}>
                  <a href={landingSectionHref(link?.href || link?.url)} style={textColor} className="inline-flex items-center gap-2 text-sm text-white/90 hover:text-[var(--color-gold)]">
                    <Icon name="chevron-right" className="size-4 text-[var(--color-gold)]" />
                    <span data-editor-inline-format-key={`field:quickLinks.${index}.${field}`}>{link?.[field]}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className={columnClass}>
          <h2 data-editor-inline-format-key="field:contactLabel" style={textColor} className={titleClass}>{data.contactLabel}</h2>
          <ul className="space-y-3">
            {contactItems.map((item, index) => (
              <li key={index}>
                <a href={landingSectionHref(bloomContactHref(item?.href || item?.url, item?.value))} style={textColor} className="inline-flex items-start gap-2.5 text-sm leading-relaxed wrap-anywhere text-white/90 hover:text-[var(--color-gold)]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--color-gold)] text-white">
                    <Icon name={item?.icon || "pin"} className="size-[1.05rem]" />
                  </span>
                  <span data-editor-inline-format-key={`field:items.${index}.value`} className="pt-1">{item?.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={columnClass}>
          <h2 data-editor-inline-format-key="field:socialLabel" style={textColor} className={titleClass}>{data.socialLabel}</h2>
          <SocialIcons links={social} />
        </div>
      </Container>
      <div className="border-t border-white/25">
        <Container className="flex flex-wrap items-center gap-x-1.5 gap-y-1 py-4 text-xs text-white/80 sm:text-sm">
          {copyright ? <span data-editor-inline-format-key="field:copyrightText" style={textColor}>{copyright}</span> : null}
          <span data-lestow-copyright data-editor-no-inline style={textColor}>
            Powered by{" "}
            <a href="https://lestow.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2 hover:text-teal-300">Lestow</a>
          </span>
        </Container>
      </div>
    </footer>
  );
}

(BloomIvfFooter1 as typeof BloomIvfFooter1 & { editorFields: readonly string[] }).editorFields = ["logo","description","quickLinksLabel","quickLinks","contactLabel","items","socialLabel","socialLinks","copyrightText"];

(BloomIvfFooter1 as typeof BloomIvfFooter1 & { manageableFields: readonly string[] }).manageableFields = ["quickLinks","items","socialLinks"];
