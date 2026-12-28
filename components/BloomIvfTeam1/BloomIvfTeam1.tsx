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

import type React from "react";
import { WebsiteIcon, preferredWebsiteIconName } from "../../../lib/websiteIcons";
import { eventsIconMap, renderEventsIcon } from "../../../lib/eventsIcons";
const TF_ICON_DEFAULTS = new Set<string>(["teachers","book","calculator","flask","laptop"]);

function tfIcon(value: unknown, fallback: React.ReactNode, className: string): React.ReactNode {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw || TF_ICON_DEFAULTS.has(raw) || isBloomIvfIcon(raw)) return fallback;
  if (eventsIconMap[raw]) return renderEventsIcon(raw, className);
  const name = preferredWebsiteIconName(raw);
  return name ? <WebsiteIcon name={name} className={className} /> : fallback;
}

function Image({ src, alt, className, fill, ...rest }: { src?: unknown; alt?: string; className?: string; fill?: boolean; [key: string]: unknown }) {
  const imageSrc = typeof src === "string" ? src : "";
  if (!imageSrc) return null;
  const imgProps = { ...rest } as Record<string, unknown>;
  for (const key of ["width", "height", "sizes", "priority", "unoptimized", "placeholder", "blurDataURL", "quality", "loader", "onLoadingComplete", "overrideSrc"]) delete imgProps[key];
  return <img src={imageSrc} alt={alt || ""} className={(fill ? "absolute inset-0 h-full w-full " : "") + (className || "")} {...imgProps} />;
}

import { BloomCarousel, bloomPhoto } from "../../../lib/bloomIvfCarousel";
type IconName =
  | "arrow-left" | "arrow-right" | "ball" | "blocks" | "book" | "bus"
  | "calculator" | "camera" | "cap" | "chevron-down" | "chevron-left"
  | "chevron-right" | "close" | "eye" | "facebook" | "flask" | "instagram"
  | "laptop" | "linkedin" | "mail" | "menu" | "monitor" | "phone" | "pin"
  | "quote" | "school" | "star" | "target" | "teachers" | "youtube"

type Photo = { src: string; alt: string }

type HeadingContent = {
  pretitle?: string;
  icon: IconName;
  title: string;
  highlight: string;
  suffix?: string;
  description?: string;
}

type SectionContent = { id: string; heading: HeadingContent }

type CarouselLabels = { label: string; previous: string; next: string; showItem: string }

type TeamContent = SectionContent & {
  items: { name: string; designation: string; image: Photo; icon: IconName }[];
  controls: CarouselLabels;
}
import { Container, Icon, SectionHeading, Reveal, isBloomIvfIcon } from "../../../lib/bloomIvfUi";

export default function BloomIvfTeam1({ data = {} }: { content: TeamContent }) {
  data = mapThemeUploadAssetsInData(data);
  const { id, heading } = data;
  const controls = data.controls || { label: "Team", previous: "Previous", next: "Next", showItem: "Show {number}" };
  const items = Array.isArray(data.items) ? data.items : [];

  return (
    <section id={id} className="relative isolate scroll-mt-28 overflow-hidden bg-white py-12 sm:py-15 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 h-44 w-64 -rotate-23 rounded-[45%] bg-[var(--color-cream)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-30 h-48 w-68 -rotate-23 rounded-[45%] bg-[var(--color-cream)]" />
      <Container>
        <Reveal>
          <SectionHeading heading={heading} />
        </Reveal>
        <Reveal className="mt-8 lg:mt-10">
          <BloomCarousel
            id={id}
            items={items}
            columns={[1, 2, 4]}
            labels={controls}
            renderItem={(member, index) => {
              const photo = bloomPhoto(member?.image);
              return (
                <article className="relative isolate aspect-[0.84] w-full overflow-hidden rounded-[1.15rem] bg-[var(--color-cream)] shadow-md motion-safe:animate-enter">
                  <div className="absolute inset-0">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover object-top" data-editor-media data-editor-media-type="image" data-editor-media-src={photo.src} data-editor-media-role={`item-image:${index}`} data-editor-media-overlay="show" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-[var(--color-gold)]">
                    <div className="flex min-h-[4.25rem] items-center gap-3 rounded-tl-[1.1rem] rounded-br-[3.3rem] bg-[var(--color-navy)] px-3 py-2.5 pr-7 text-white sm:gap-2.5 xl:gap-3 xl:px-3.5 xl:pr-8">
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--color-cream)] text-[var(--color-amber-ink)] xl:size-10">
                        {tfIcon(member?.icon, <Icon name={member?.icon || "stethoscope"} className="size-6 xl:size-7" />, "size-6 xl:size-7")}
                      </span>
                      <div>
                        <h3 data-editor-inline-format-key={`field:items.${index}.name`} className="text-sm leading-tight font-bold sm:text-base lg:text-sm xl:text-base">{member?.name ?? member?.title}</h3>
                        <p data-editor-inline-format-key={`field:items.${index}.designation`} className="mt-0.5 text-xs leading-tight text-white/90 xl:text-sm">{member?.designation ?? member?.description ?? member?.desc}</p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }}
          />
        </Reveal>
      </Container>
    </section>
  );
}

(BloomIvfTeam1 as typeof BloomIvfTeam1 & { editorFields: readonly string[] }).editorFields = ["heading","items"];

(BloomIvfTeam1 as typeof BloomIvfTeam1 & { manageableFields: readonly string[] }).manageableFields = ["items"];
