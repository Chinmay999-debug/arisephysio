import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import g1 from "@/assets/gallery/g1.webp";
import g2 from "@/assets/gallery/g2.webp";
import g3 from "@/assets/gallery/g3.webp";
import g4 from "@/assets/gallery/g4.webp";
import g5 from "@/assets/gallery/g5.webp";
import g6 from "@/assets/gallery/g6.webp";
import g7 from "@/assets/gallery/g7.webp";
import g8 from "@/assets/gallery/g8.webp";

const images: { src: string; alt: string }[] = [
  { src: g1, alt: "Arise Physiotherapy clinic photo 1" },
  { src: g2, alt: "Arise Physiotherapy clinic photo 2" },
  { src: g3, alt: "Arise Physiotherapy clinic photo 3" },
  { src: g4, alt: "Arise Physiotherapy clinic photo 4" },
  { src: g5, alt: "Arise Physiotherapy clinic photo 5" },
  { src: g6, alt: "Arise Physiotherapy clinic photo 6" },
  { src: g7, alt: "Arise Physiotherapy clinic photo 7" },
  { src: g8, alt: "Arise Physiotherapy clinic photo 8" },
];

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let running = false;
    let pos = el.scrollLeft;
    let half = el.scrollWidth / 2;
    let last = 0;

    const measure = () => {
      half = el.scrollWidth / 2;
    };
    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      if (!pausedRef.current) {
        // keep a float position so slow speeds are not rounded away
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos += dt * 0.05;
        if (pos >= half) pos -= half;
        el.scrollLeft = pos;
      } else {
        pos = el.scrollLeft;
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // only animate while the gallery is on screen and the tab is visible
    let inView = false;
    const sync = () => (inView && !document.hidden ? start() : stop());
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const card =
      (el.querySelector("[data-gallery-card]") as HTMLElement | null)?.offsetWidth ?? 400;
    if (dir === -1 && el.scrollLeft < card + 20) el.scrollLeft += half;
    el.scrollBy({ left: dir * (card + 20), behavior: "smooth" });
  }, []);

  // Repeat the list enough times that each half is wider than the viewport.
  const half = Array.from({ length: Math.max(1, Math.ceil(8 / images.length)) }).flatMap(
    () => images,
  );

  return (
    <section id="gallery" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center lg:mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-mint mb-5">— Gallery</div>
          <h2 className="font-display text-4xl leading-[1.05] lg:text-6xl">
            A look inside <span className="italic text-gradient-mint">Arise</span>.
          </h2>
        </div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onTouchStart={() => (pausedRef.current = true)}
        onTouchEnd={() => setTimeout(() => (pausedRef.current = false), 2500)}
        onFocus={() => (pausedRef.current = true)}
        onBlur={() => (pausedRef.current = false)}
      >
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => scrollByCard(-1)}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mint/40 bg-surface-elevated text-mint shadow-lg transition hover:bg-mint hover:text-background sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => scrollByCard(1)}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mint/40 bg-surface-elevated text-mint shadow-lg transition hover:bg-mint hover:text-background sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-[8%] bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-[5] w-[8%] bg-gradient-to-l from-background to-transparent" />
        <div
          ref={trackRef}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max gap-5 py-2">
            {[...half, ...half].map((img, i) => (
              <div
                key={`${img.alt}-${i}`}
                data-gallery-card
                aria-hidden={i >= half.length}
                className="group relative [contain:layout_paint] h-[300px] w-[330px] shrink-0 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-elevated to-surface shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)] transition-[border-color] duration-500 hover:border-mint/50 sm:h-[360px] sm:w-[440px]"
              >
                <div className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-transparent via-mint to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                <img
                  src={img.src}
                  alt={i >= half.length ? "" : img.alt}
                  loading="lazy"
                  decoding="async"
                  width={880}
                  height={720}
                  draggable={false}
                  className="h-full w-full object-cover "
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
