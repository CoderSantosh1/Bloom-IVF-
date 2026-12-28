"use client";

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

function tfHeaderRef(node: HTMLElement | null) {
  if (!node) return;
  const host =
    (node.closest("[data-section-type]") as HTMLElement | null) ||
    (node.closest("[data-variant]") as HTMLElement | null) ||
    node;
  const sticky = node.getAttribute("data-tf-header-type") !== "scroll";
  const overlay = node.hasAttribute("data-tf-overlay");
  const previous = host !== node ? (host.previousElementSibling as HTMLElement | null) : null;
  const topbar =
    previous &&
    (previous.getAttribute("data-section-type") === "Topbar" ||
      previous.getAttribute("data-variant") === "BloomIvfTopbar1")
      ? previous
      : null;
  if (topbar) {
    topbar.style.position = sticky ? "sticky" : "";
    topbar.style.top = sticky ? "0px" : "";
    topbar.style.zIndex = sticky ? "51" : "";
  }
  host.style.position = sticky ? "sticky" : overlay ? "relative" : "";
  host.style.top = sticky ? `${topbar ? topbar.offsetHeight : 0}px` : "";
  host.style.zIndex = sticky || overlay ? "50" : "";
  host.style.marginBottom = overlay ? `-${node.offsetHeight}px` : "";
}

function tfHeaderHeight() {
  const header = document.querySelector("header[data-tf-header-type]") as HTMLElement | null;
  if (!header) return 0;
  const host = (header.closest("[data-section-type],[data-variant]") as HTMLElement | null) || header;
  const offset = parseFloat(host.style.top || "0") || 0;
  return header.getBoundingClientRect().height + offset;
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
import { useEffect, useRef, useState } from "react";
type Photo = { src: string; alt: string }

type Link = { name: string; href: string }

type HeaderContent = {
  logo: Photo;
  name: string;
  subtitle: string;
  menu: Link[];
  action: Link;
  navigationLabel: string;
  openMenu: string;
  closeMenu: string;
  skipLabel: string;
}

import { Icon } from "../../../lib/bloomIvfUi";
import { getActiveMenuItemStyle, type HeaderActiveMenuStyle } from "./activeMenuStyles";

function bloomActiveMenuStyle(data: any) {
  const style = (data.headerActiveMenuStyle || "underline") as HeaderActiveMenuStyle;
  const baseText = data.headerTextColor || "var(--color-navy, #0c2f3a)";
  const textColor = data.headerActiveTextColor || (style === "text-only" ? "#a84b63" : baseText);
  const result = getActiveMenuItemStyle(style, textColor, data.headerActiveBackgroundColor || "#2aa8a5", {
    keepTextColor: data.headerActiveKeepTextColor ?? false,
    defaultTextColor: baseText,
    lineGap: data.headerActiveLineGap,
    menuPadding: data.headerActiveMenuPadding,
  });
  const lineColor = data.headerActiveTextColor && !data.headerActiveKeepTextColor ? data.headerActiveTextColor : "var(--color-gold, #2aa8a5)";
  if (style === "underline") return { ...result, borderBottom: `3px solid ${lineColor}` };
  if (style === "curved-underline") return { ...result, boxShadow: `inset 0 -3px 0 ${lineColor}`, paddingLeft: 8, paddingRight: 8 };
  if (style === "background") return { ...result, paddingLeft: Math.max(10, Number(data.headerActiveMenuPadding ?? 8)), paddingRight: Math.max(10, Number(data.headerActiveMenuPadding ?? 8)) };
  return result;
}

function tfEditorScroller(start) {
  const marked = document.querySelector("[data-template-scroll]");
  if (marked && /(auto|scroll)/.test(getComputedStyle(marked).overflowY) && marked.scrollHeight > marked.clientHeight + 4) return marked;
  let node = (start || document.querySelector("header"))?.parentElement || null;
  while (node) {
    const style = getComputedStyle(node);
    if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 4) return node;
    node = node.parentElement;
  }
  return null;
}
function tfScrollTop() {
  const scroller = tfEditorScroller(document.querySelector("header"));
  return scroller ? scroller.scrollTop : window.scrollY;
}
function tfScrollLine(offset) {
  const scroller = tfEditorScroller(document.querySelector("header"));
  return (scroller ? scroller.getBoundingClientRect().top : 0) + offset;
}
function tfScrollOffset(el) {
  const scroller = tfEditorScroller(document.querySelector("header"));
  return el.getBoundingClientRect().top - (scroller ? scroller.getBoundingClientRect().top : 0) + tfScrollTop();
}

export default function BloomIvfHeader1({ data = {} }: { content: HeaderContent }) {
  data = mapThemeUploadAssetsInData(data);
  if (typeof document !== "undefined" && !document.getElementById("theme-template-font-style")) { for (const family of ["Lora","Plus+Jakarta+Sans"]) { const link = document.createElement("link"); link.rel = "stylesheet"; link.href = "https://fonts.googleapis.com/css2?family=" + family + ":wght@300;400;500;600;700&display=swap"; link.onerror = () => { link.onerror = null; link.href = "https://fonts.googleapis.com/css2?family=" + family + "&display=swap"; }; document.head.appendChild(link); } const style = document.createElement("style"); style.id = "theme-template-font-style"; style.textContent = "[data-site-theme-root]{font-family:var(--font-body),sans-serif}[data-site-theme-root] :where(h1,h2,h3,h4,h5,h6){font-family:var(--font-heading),var(--font-body),serif}"; document.head.appendChild(style); }

  const { logo, name, subtitle, navigationLabel, openMenu, closeMenu } = data;
  const logoSrc = (typeof data.logoImage === "string" && data.logoImage) || (typeof logo === "string" ? logo : logo?.src) || "";
  const logoAlt = data.logoAlt || (typeof logo === "object" ? logo?.alt : "") || "";
  const rawLinks = Array.isArray(data.menu) ? data.menu : Array.isArray(data.navLinks) ? data.navLinks : Array.isArray(data.links) ? data.links : [];
  const toLink = (item) => ({
    label: String(item?.label ?? item?.name ?? ""),
    href: landingSectionHref(item?.href || item?.url || item?.link || "#"),
    children: Array.isArray(item?.children) ? item.children.map(toLink) : [],
  });
  const links = rawLinks.filter((item) => item && (item.label || item.name)).map(toLink);
  const action = data.action && typeof data.action === "object" ? data.action : { name: "Contact", href: "#contact" };
  const actionLabel = action.name ?? action.label ?? "Contact Us";
  const [expanded, setExpanded] = useState(false);
  const home = links[0]?.href || "#home";
  const [active, setActive] = useState(home);
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const linkKey = links.map((l) => l.href).join("|");
  const headerType = data?.headerType ?? "sticky";
  const customActive = Boolean(
    data.headerActiveMenuStyle ||
      data.headerActiveTextColor ||
      data.headerActiveBackgroundColor ||
      data.headerActiveKeepTextColor ||
      data.headerActiveLineGap != null ||
      data.headerActiveMenuPadding != null,
  );
  const activeStyle = customActive ? bloomActiveMenuStyle(data) : { boxShadow: "inset 0 -3px 0 var(--color-gold, #2aa8a5)" };
  const textStyle = data.headerTextColor ? { color: data.headerTextColor } : undefined;

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;
    const sync = () => tfHeaderRef(node);
    sync();
    const host = node.closest("[data-section-type],[data-variant]");
    const previous = host?.previousElementSibling;
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null;
    if (observer && previous) observer.observe(previous);
    window.addEventListener("resize", sync);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [headerType]);

  useEffect(() => {
    const navHrefs = linkKey.split("|").filter((h) => h.startsWith("#"));

    function updateActiveOnScroll() {
      // 1. If near top of page, activate home
      if (tfScrollTop() < 80) {
        setActive(home);
        return;
      }

      // 2. If scrolled near the very bottom of page, activate last item
      const scroller = tfEditorScroller(document.querySelector("header"));
      const isAtBottom = scroller
        ? scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 60
        : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isAtBottom) {
        const lastHref = navHrefs[navHrefs.length - 1];
        if (lastHref) setActive(lastHref);
        return;
      }

      // 3. Header height is ~70-80px. Check which section spans the active viewport line
      let currentSection = home;
      const line = tfScrollLine(Math.max(180, tfHeaderHeight() + 60));
      for (const href of navHrefs) {
        const id = href.replace(/^#/, "");
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          currentSection = href;
        }
      }

      setActive(currentSection);
    }

    updateActiveOnScroll();
    const tfScrollTarget = tfEditorScroller(document.querySelector("header")) || window; tfScrollTarget.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    window.addEventListener("hashchange", updateActiveOnScroll);

    return () => {
      tfScrollTarget.removeEventListener("scroll", updateActiveOnScroll);
      window.removeEventListener("hashchange", updateActiveOnScroll);
    };
  }, [linkKey, home]);

  useEffect(() => {
    if (!expanded) return;
    // Preview intercepts anchor clicks in the capture phase, so close the menu from window.
    const closeOnLink = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (target?.closest?.("#mobile-navigation a")) setExpanded(false);
    };
    window.addEventListener("click", closeOnLink, true);
    return () => window.removeEventListener("click", closeOnLink, true);
  }, [expanded]);

  function goToSection(event, href: string) {
    const id = String(href || "").replace(/^#/, "");
    const target = id ? document.getElementById(id) : null;
    if (target) {
      event.preventDefault();
      const header = document.querySelector("header");
      const scroller = tfEditorScroller(header);
      const offset = tfHeaderHeight() + 8;
      if (scroller) {
        const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - offset;
        scroller.scrollTo({ top, behavior: "smooth" });
      } else {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
      }
    }
    setActive(href);
    setExpanded(false);
  }

  return (
    <header
      className="relative top-0 z-30 w-full border-b border-slate-100 bg-white shadow-[0_2px_12px_#0c2f3a14]"
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape") {
          setExpanded(false);
          menuButton.current?.focus();
        }
      }}
     style={tfChromeStyle(data, "header")} data-tf-header-type={headerType} ref={headerRef}>
      <div className="relative mx-auto flex min-h-[4.4rem] max-w-[92rem] items-center justify-between gap-4 px-5 sm:px-8 lg:min-h-[5rem] xl:px-12">
        <a href={landingSectionHref(home)} className="inline-flex min-w-0 items-center gap-3 rounded-sm min-[1100px]:shrink-0 text-[var(--color-navy)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-amber-ink)] sm:gap-4" onClick={() => setExpanded(false)}>
          <Image src={logoSrc} alt={logoAlt} width={84} height={68} className="h-auto w-[3rem] shrink-0 sm:w-[4.3rem] lg:w-[4.65rem]" data-editor-media data-editor-media-type="image" data-editor-media-src={logoSrc} data-editor-media-role="logo" data-editor-media-overlay="show" />
          <span style={textStyle} className="min-w-0 border-l border-[var(--color-gold)] pl-3 text-[1.12rem] leading-[1.03] font-extrabold tracking-[-0.035em] sm:pl-4 sm:text-2xl xl:text-[1.75rem]">
            <span className="block">{name}</span>
            <span className="block text-[0.85em] leading-[1.16]">{subtitle}</span>
          </span>
        </a>

        <nav aria-label={navigationLabel} className={`hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-y-1 py-1 min-[1100px]:flex ${links.length > 7 ? "gap-x-3 xl:gap-x-4 2xl:gap-x-6" : "gap-x-4 xl:gap-x-6 2xl:gap-x-8"}`}>
          {links.map((item, index) => {
            const { label, href } = item;
            const isActive = active === href || item.children.some((child) => child.href === active);
            const anchor = (
            <a
              key={index}
              href={href}
              aria-current={isActive ? "location" : undefined}
              style={isActive ? activeStyle : textStyle}
              onClick={(event) => goToSection(event, href)}
              className={`relative whitespace-nowrap px-0.5 py-2.5 text-[0.8rem] font-bold text-[var(--color-navy)] motion-reduce:after:transition-none xl:text-sm ${customActive ? "hover:text-[var(--color-amber-ink,#a84b63)]" : "after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:scale-x-0 after:bg-[var(--color-gold)] after:transition-transform hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=location]:after:scale-x-100"}`}
            >
              {label}
              {item.children.length ? <Icon name="chevron-down" className="ml-1 inline size-3.5" /> : null}
            </a>
            );
            if (!item.children.length) return anchor;
            return (
              <div key={index} className="group/nav relative">
                {anchor}
                <div className="absolute top-full left-0 z-40 hidden min-w-44 rounded-lg border border-slate-100 bg-white py-2 shadow-lg group-hover/nav:block group-focus-within/nav:block">
                  {item.children.map((child, childIndex) => (
                    <a key={childIndex} href={child.href} onClick={(event) => goToSection(event, child.href)} className="block whitespace-nowrap px-4 py-2 text-sm font-semibold text-[var(--color-navy)] hover:bg-[var(--color-cream)]">
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {actionLabel ? (
        <a href={landingSectionHref(action.href)} className="hidden shrink-0 items-center gap-2.5 rounded-lg bg-linear-to-r from-[var(--color-gold)] to-teal-600 px-4 py-3 text-sm font-extrabold text-white hover:to-teal-500 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--color-amber-ink)] min-[1100px]:inline-flex xl:px-5">
          <Icon name="phone" className="size-[1.15rem]" />
          <span data-editor-inline-format-key={action.name != null ? "field:action.name" : "field:action.label"}>{actionLabel}</span>
        </a>
        ) : null}

        <button
          type="button"
          ref={menuButton}
          aria-label={expanded ? closeMenu : openMenu}
          aria-controls="mobile-navigation"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border border-[color-mix(in_srgb,var(--color-navy)_10%,transparent)] bg-[var(--color-cream)] text-[var(--color-navy)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-gold)_25%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber-ink)] min-[1100px]:hidden"
        >
          <Icon name={expanded ? "close" : "menu"} className="size-6" />
        </button>

        <nav
          id="mobile-navigation"
          aria-label={navigationLabel}
          hidden={!expanded}
          className="absolute inset-x-0 top-full max-h-[70dvh] overflow-auto border-t border-slate-100 bg-white px-5 pt-2 pb-5 shadow-lg motion-safe:animate-fade sm:px-8 min-[1100px]:hidden"
        >
          {[...links.flatMap((item) => [item, ...item.children]), ...(actionLabel ? [toLink({ label: actionLabel, href: action.href || action.url || "#contact" })] : [])].map((item, index) => {
            const { label, href } = item;
            const isActive = active === href;
            return (
            <a
              key={index}
              href={href}
              aria-current={isActive ? "location" : undefined}
              style={isActive && customActive ? activeStyle : undefined}
              onClick={(event) => goToSection(event, href)}
              className={`block rounded-md px-3 py-3 text-sm font-bold text-[var(--color-navy)] outline-[var(--color-amber-ink)] hover:bg-[var(--color-cream)] ${customActive ? "" : "aria-[current=location]:bg-[var(--color-cream)]"}`}
            >
              {label}
            </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

(BloomIvfHeader1 as typeof BloomIvfHeader1 & { editorFields: readonly string[] }).editorFields = ["logo","name","subtitle","action","menu"];
