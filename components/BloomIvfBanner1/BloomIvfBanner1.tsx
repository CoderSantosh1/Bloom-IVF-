"use client";
import { mapThemeUploadAssetsInData } from "../../../lib/bloomIvfAssets";
function tfPagerRef(node: HTMLElement | null) {
  if (!node || typeof window === "undefined") return;
  const scope = (node.closest("[data-section-type]") || node.closest("section") || node.parentElement) as HTMLElement | null;
  if (!scope || scope.dataset.tfPager) return;
  scope.dataset.tfPager = "1";
  const update = () => {
    const overflow = Array.from(scope.querySelectorAll<HTMLElement>("*")).some(
      (el) => !el.closest("[data-tf-pager]") && el.children.length > 1 && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== "visible",
    );
    scope.querySelectorAll<HTMLElement>("[data-tf-pager]").forEach((button) => {
      button.style.display = "";
    });
  };
  window.requestAnimationFrame(update);
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(update).observe(scope);
  new MutationObserver(update).observe(scope, { childList: true, subtree: true });
}

function Image({ src, alt, className, fill, ...rest }: { src?: unknown; alt?: string; className?: string; fill?: boolean; [key: string]: unknown }) {
  const imageSrc = typeof src === "string" ? src : "";
  if (!imageSrc) return null;
  const imgProps = { ...rest } as Record<string, unknown>;
  for (const key of ["width", "height", "sizes", "priority", "unoptimized", "placeholder", "blurDataURL", "quality", "loader", "onLoadingComplete", "overrideSrc"]) delete imgProps[key];
  return <img src={imageSrc} alt={alt || ""} className={(fill ? "absolute inset-0 h-full w-full " : "") + (className || "")} {...imgProps} />;
}

import { useEffect, useRef, useState } from "react";
type Photo = { src: string; alt: string }

type CarouselLabels = { label: string; previous: string; next: string; showItem: string }

type BannerContent = {
  id: string;
  pretitle: string;
  title: string;
  highlight: string;
  images: Photo[];
  controls: CarouselLabels;
}

type IconName =
  | "arrow-left" | "arrow-right" | "ball" | "blocks" | "book" | "bus"
  | "calculator" | "camera" | "cap" | "chevron-down" | "chevron-left"
  | "chevron-right" | "close" | "eye" | "facebook" | "flask" | "instagram"
  | "laptop" | "linkedin" | "mail" | "menu" | "monitor" | "phone" | "pin"
  | "quote" | "school" | "star" | "target" | "teachers" | "youtube"

type HeadingContent = {
  pretitle?: string;
  icon: IconName;
  title: string;
  highlight: string;
  suffix?: string;
  description?: string;
}

type SectionContent = { id: string; heading: HeadingContent }

type TestimonialContent = SectionContent & {
  ratingLabel: string;
  items: { name: string; designation: string; quote: string; rating: number; image: Photo }[];
  controls: CarouselLabels;
}
import { Container, Icon, SectionHeading, Reveal } from "../../../lib/bloomIvfUi";
export default function BloomIvfBanner1({ data = {} }: { content: BannerContent }) {
  data = mapThemeUploadAssetsInData(data);
  const { id, pretitle: eyebrow, title, highlight } = data;
  const controls = data.controls || { label: "Banner", previous: "Previous", next: "Next", showItem: "" };
  const images = Array.isArray(data.images) ? data.images : [];
  const [activeIndex, setActive] = useState(0);
  const active = images.length ? Math.min(activeIndex, images.length - 1) : 0;
  const hasSlides = images.length > 1;
  const previousCount = useRef(images.length);
  const slideSrc = (image) => (typeof image === "string" ? image : image?.src || image?.image || "");

  useEffect(() => {
    if (images.length > previousCount.current) setActive(images.length - 1);
    previousCount.current = images.length;
  }, [images.length]);

  function move(step: number) {
    setActive((current) => (Math.min(current, images.length - 1) + step + images.length) % images.length);
  }

  return (
    <section
      id={id}
      aria-label={controls.label}
      className="relative isolate flex min-h-[29rem] scroll-mt-20 items-end justify-center overflow-hidden bg-[var(--color-navy)] px-4 pb-12 sm:min-h-[32rem] sm:items-center sm:px-16 sm:pb-0 lg:min-h-[clamp(33rem,45.3vw,51rem)]"
      onKeyDown={(event) => {
        if (!hasSlides || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="absolute inset-0 -z-10" aria-live="polite">
        {images.map((image, index) => (
          <div
            key={index}
            aria-hidden={index !== active}
            className={`absolute inset-0 motion-safe:transition-opacity motion-safe:duration-700 ${index === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={slideSrc(image)}
              alt={typeof image === "string" ? "" : image?.alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : undefined}
              fetchPriority={index === 0 ? "high" : undefined}
              className="object-cover object-[63%_center] sm:object-center" data-editor-media data-editor-media-type="image" data-editor-media-src={slideSrc(image)} data-editor-media-overlay="show" />
          </div>
        ))}
      </div>
      <style>{`@keyframes bloom-ivf-enter{0%{opacity:0;transform:translateY(28px) scale(.98)}100%{opacity:1;transform:translateY(0) scale(1)}}@media (prefers-reduced-motion:no-preference){.ivf-banner-card{animation:bloom-ivf-enter 800ms cubic-bezier(.2,.65,.3,1) 300ms both}}`}</style>
      <div className="ivf-banner-card w-full max-w-md rounded-2xl border border-white/25 bg-[color-mix(in_srgb,var(--color-navy)_80%,transparent)] px-5 py-5 shadow-2xl sm:w-[70vw] sm:max-w-none sm:px-9 sm:py-11 lg:w-[60vw] lg:max-w-[70rem] lg:px-[min(3.9vw,4.5rem)] lg:py-[clamp(3rem,5vw,5rem)]">
        <p className="mb-2.5 flex items-center gap-2.5 text-lg leading-tight font-extrabold text-white sm:mb-4 sm:gap-3.5 sm:text-[clamp(1.55rem,3.2vw,3.25rem)]">
          <span aria-hidden="true" className="h-1 w-8 shrink-0 bg-[var(--color-gold)] sm:h-[0.2em] sm:w-[1.6em]" />
          <span data-editor-inline-format-key="field:pretitle">{eyebrow}</span>
        </p>
        <h1 className="text-[clamp(1.9rem,6.6vw,2.65rem)] leading-[1.11] font-extrabold tracking-[-0.028em] text-white sm:text-[clamp(2.05rem,4.72vw,5rem)]">
          <span data-editor-inline-format-key="field:title">{title}</span>{" "}
          <span data-editor-inline-format-key="field:highlight" className="block text-[var(--color-gold)] sm:whitespace-nowrap">{highlight}</span>
        </h1>
      </div>
      {hasSlides && (
        <div className="pointer-events-none absolute inset-x-0 top-[42%] flex -translate-y-1/2 justify-between px-4 sm:top-1/2 sm:px-8 lg:px-[2.7vw]">
          <button data-tf-pager="" ref={tfPagerRef} type="button" aria-label={controls.previous} onClick={() => move(-1)} className="pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full bg-[var(--color-gold)] text-white shadow-md transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
            <Icon name="arrow-left" className="size-5" />
          </button>
          <button data-tf-pager="" ref={tfPagerRef} type="button" aria-label={controls.next} onClick={() => move(1)} className="pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full bg-[var(--color-gold)] text-white shadow-md transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white">
            <Icon name="arrow-right" className="size-5" />
          </button>
        </div>
      )}
    </section>
  );
}

export function Testimonials({ content }: { content: TestimonialContent }) {
  const { id, heading, ratingLabel, items, controls } = content;
  const [active, setActive] = useState(0);
  const [clickedArrow, setClickedArrow] = useState<"prev" | "next" | null>(null);
  const item = items[active];

  function prevSlide() {
    setClickedArrow("prev");
    setActive((curr) => (curr + items.length - 1) % items.length);
  }

  function nextSlide() {
    setClickedArrow("next");
    setActive((curr) => (curr + 1) % items.length);
  }

  const baseBtn =
    "grid cursor-pointer place-items-center rounded-full shadow-sm transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-navy)]";
  const inactiveBtn =
    "border border-slate-200/80 bg-white text-[var(--color-navy)] hover:bg-[var(--color-cream)] hover:border-[color-mix(in_srgb,var(--color-gold)_50%,transparent)]";
  const activeBtn =
    "border border-[var(--color-gold)] bg-[var(--color-gold)] text-white hover:bg-teal-600 shadow-[color-mix(in_srgb,var(--color-gold)_25%,transparent)]";

  return (
    <section id={id} className="relative isolate scroll-mt-28 overflow-hidden bg-white py-14 sm:py-16 lg:py-18">
      <div aria-hidden="true" className="pointer-events-none absolute -top-19 -left-16 h-35 w-57 rotate-[-28deg] rounded-[45%] bg-[var(--color-cream)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-19 h-36 w-65 -rotate-26 rounded-[45%] bg-[var(--color-cream)]" />
      <Container>
        <Reveal><SectionHeading heading={heading} /></Reveal>
        {item && (
          <Reveal className="relative mx-auto mt-8 max-w-[72rem] sm:mt-10">
            <div
              key={active}
              aria-live="polite"
              className="relative isolate grid gap-6 overflow-hidden rounded-[1.65rem] border border-teal-100/80 bg-white p-5 shadow-[0_14px_32px_#0c2f3a18] motion-safe:animate-fade sm:grid-cols-[0.68fr_1.5fr] sm:items-center sm:gap-8 sm:p-8 lg:gap-12 lg:p-9"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-17 -bottom-24 -z-10 h-48 w-83 -rotate-24 rounded-[45%] bg-[var(--color-cream)]" />
              <div className="relative mx-auto aspect-[1.08] w-full max-w-65 before:absolute before:inset-0 before:-translate-x-2 before:translate-y-2 before:rounded-[1.4rem] before:bg-[var(--color-gold)] sm:before:-translate-x-4 sm:before:translate-y-3">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 639px) 75vw, 260px" className="rounded-[1.35rem] border-2 border-white object-cover" data-editor-media data-editor-media-type="image" data-editor-media-src={item.image.src} data-editor-media-overlay="show" />
              </div>
              <figure className="relative pb-1">
                <Icon name="quote" className="mb-1.5 size-11 text-[var(--color-gold)] sm:size-12" />
                <Icon name="quote" className="pointer-events-none absolute -top-1 right-0 -z-10 size-18 rotate-180 text-[var(--color-cream)] sm:size-24" />
                <blockquote className="max-w-[37rem] font-[family-name:var(--font-serif)] text-xl leading-snug font-semibold text-[var(--color-navy)] italic sm:text-2xl">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-4">
                  <div role="img" aria-label={ratingLabel.replace("{rating}", String(item.rating))} className="mb-1.5 flex gap-0.5 text-[var(--color-gold)]">
                    {Array.from({ length: item.rating }, (_, index) => <Icon name="star" key={index} className="size-[1.3rem]" />)}
                  </div>
                  <span className="block text-lg font-extrabold sm:text-xl">{item.name}</span>
                  <span className="block text-sm leading-relaxed text-slate-600 sm:text-base">{item.designation}</span>
                </figcaption>
              </figure>
            </div>
            {items.length > 1 && (
              <div aria-label={controls.label} className="mt-6 flex items-center justify-center gap-4">
                <button data-tf-pager="" ref={tfPagerRef}
                  type="button"
                  aria-label={controls.previous}
                  onClick={prevSlide}
                  className={`size-10 ${baseBtn} ${
                    clickedArrow === "prev" ? activeBtn : inactiveBtn
                  }`}
                >
                  <Icon name="chevron-left" className="size-5" />
                </button>
                {items.map(({ name }, index) => (
                  <button
                    type="button"
                    key={index}
                    aria-label={controls.showItem.replace("{number}", String(index + 1))}
                    aria-current={index === active ? "true" : undefined}
                    onClick={() => {
                      setClickedArrow(null);
                      setActive(index);
                    }}
                    className="grid size-7 cursor-pointer place-items-center rounded-full"
                  >
                    <span className={`size-2.5 rounded-full transition-colors ${index === active ? "bg-[var(--color-gold)]" : "bg-slate-300 hover:bg-teal-500"}`} />
                  </button>
                ))}
                <button data-tf-pager="" ref={tfPagerRef}
                  type="button"
                  aria-label={controls.next}
                  onClick={nextSlide}
                  className={`size-10 ${baseBtn} ${
                    clickedArrow === "next" ? activeBtn : inactiveBtn
                  }`}
                >
                  <Icon name="chevron-right" className="size-5" />
                </button>
              </div>
            )}
          </Reveal>
        )}
      </Container>
    </section>
  );
}

(BloomIvfBanner1 as typeof BloomIvfBanner1 & { editorFields: readonly string[] }).editorFields = ["pretitle","title","highlight","images"];

(BloomIvfBanner1 as typeof BloomIvfBanner1 & { manageableFields: readonly string[] }).manageableFields = ["images"];
