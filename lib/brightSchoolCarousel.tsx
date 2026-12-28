"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./brightSchoolUi";

export function brightPhoto(value: unknown): { src: string; alt: string } {
  if (typeof value === "string") return { src: value, alt: "" };
  const photo = (value || {}) as { src?: unknown; image?: unknown; url?: unknown; alt?: unknown };
  const src = [photo.src, photo.image, photo.url].find((item) => typeof item === "string" && item) as string | undefined;
  return { src: src || "", alt: typeof photo.alt === "string" ? photo.alt : "" };
}

type CarouselProps<T> = {
  id?: string;
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  /** Columns for mobile, tablet and desktop. */
  columns: [number, number, number];
  rows?: number;
  gap?: number;
  labels?: { label?: string; previous?: string; next?: string; showItem?: string };
};

const arrowClass =
  "absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[var(--color-gold)] bg-[var(--color-gold)] text-[var(--color-navy)] shadow-md transition-all duration-200 hover:scale-105 hover:bg-amber-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-navy)]";

/** The editor remounts sections after edits, so keep the carousel position outside React state. */
const carouselMemory = new Map<string, { start: number; count: number }>();
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Active slide index that survives editor remounts and jumps to newly added items. */
export function useBrightSlide(key: string, count: number) {
  const [active, setActive] = useState(0);
  const [restored, setRestored] = useState(false);
  const previousCount = useRef(count);
  useIsoLayoutEffect(() => {
    const saved = carouselMemory.get(key);
    if (saved) {
      previousCount.current = saved.count;
      setActive(saved.start);
    }
    setRestored(true);
  }, [key]);
  const index = count ? Math.min(active, count - 1) : 0;
  useIsoLayoutEffect(() => {
    if (!restored) return;
    const next = count > previousCount.current ? count - 1 : index;
    previousCount.current = count;
    if (next !== active) setActive(next);
    carouselMemory.set(key, { start: next, count });
  }, [restored, count, index, active, key]);
  return [index, setActive] as const;
}

export function BrightCarousel<T>({ id, items, renderItem, columns, rows = 1, gap = 16, labels }: CarouselProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const memoryKey = id || labels?.label || "bright";
  const [cols, setCols] = useState(columns[2]);
  const [start, setStart] = useState(0);
  const [restored, setRestored] = useState(false);
  const previousCount = useRef(items.length);
  const [mobile, tablet, desktop] = columns;

  useIsoLayoutEffect(() => {
    const node = rootRef.current;
    const probe = probeRef.current;
    if (!node || !probe) return;
    const measure = () => {
      const count = getComputedStyle(probe).gridTemplateColumns.split(" ").filter(Boolean).length;
      setCols(count >= 3 ? desktop : count === 2 ? tablet : mobile);
    };
    measure();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [mobile, tablet, desktop]);

  useIsoLayoutEffect(() => {
    const saved = carouselMemory.get(memoryKey);
    if (saved) {
      previousCount.current = saved.count;
      setStart(saved.start);
    }
    setRestored(true);
  }, [memoryKey]);

  const perPage = Math.max(1, cols * rows);
  const scrollable = items.length > perPage;
  const step = rows > 1 ? perPage : 1;
  const pages = scrollable ? (rows > 1 ? Math.ceil(items.length / perPage) : items.length - perPage + 1) : 1;
  const page = Math.min(start, pages - 1);

  useIsoLayoutEffect(() => {
    if (!restored) return;
    const next = items.length > previousCount.current ? pages - 1 : page;
    previousCount.current = items.length;
    if (next !== start) setStart(next);
    carouselMemory.set(memoryKey, { start: next, count: items.length });
  }, [restored, items.length, pages, page, start, memoryKey]);

  const offset = scrollable ? page * step : 0;
  const visible = items.slice(offset, offset + perPage);
  const move = (delta: number) => setStart((page + delta + pages) % pages);
  const trackId = `${id || "bright"}-cards`;
  const itemWidth = `calc((100% - ${gap * (cols - 1)}px) / ${cols})`;

  return (
    <div ref={rootRef} role="group" aria-label={labels?.label || "Items"}>
      <div ref={probeRef} aria-hidden="true" className="pointer-events-none invisible absolute h-0 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" />
      <div className={`relative ${scrollable ? "px-12 lg:px-14" : ""}`}>
        <div id={trackId} className="flex flex-wrap justify-center" style={{ gap }}>
          {visible.map((item, index) => (
            <div key={offset + index} className="min-w-0" style={{ width: itemWidth, maxWidth: cols === 1 ? "26rem" : undefined }}>
              {renderItem(item, offset + index)}
            </div>
          ))}
        </div>
        {scrollable ? (
          <>
            <button type="button" data-editor-no-inline aria-label={labels?.previous || "Previous"} aria-controls={trackId} onClick={() => move(-1)} className={`${arrowClass} left-0 lg:left-2`}>
              <Icon name="chevron-left" className="size-5" />
            </button>
            <button type="button" data-editor-no-inline aria-label={labels?.next || "Next"} aria-controls={trackId} onClick={() => move(1)} className={`${arrowClass} right-0 lg:right-2`}>
              <Icon name="chevron-right" className="size-5" />
            </button>
          </>
        ) : null}
      </div>
      {scrollable ? (
        <div className="mt-5 flex flex-wrap justify-center gap-0.5">
          {Array.from({ length: pages }, (_, index) => (
            <button
              key={index}
              type="button"
              data-editor-no-inline
              aria-label={String(labels?.showItem || "Show {number}").replace("{number}", String(index + 1))}
              aria-controls={trackId}
              aria-current={page === index}
              onClick={() => setStart(index)}
              className="group/dot grid size-7 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[var(--color-navy)]"
            >
              <span className={`size-2.5 rounded-full transition-colors ${page === index ? "bg-[var(--color-gold)]" : "bg-slate-300 group-hover/dot:bg-amber-400"}`} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
