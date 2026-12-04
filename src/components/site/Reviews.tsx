import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "BL Agrawal",
    stars: 5,
    text: "I recently took session for back pain, I feel relief and Dr. Kamlesh treatment was very good. Staff & treatment was really appreciable.",
  },
  {
    name: "Ritu Mishra",
    stars: 5,
    text: "I Excellent experience the clinic is very nice and well maintained the doctor listened patiently, explained ever Clearly and provided effective treatment The staff is polite supportive and appointments are well managed. I felt much better after the session highly recommended for anyone looking for professional and quality care.🌸",
  },
  {
    name: "Sandhya Sharma",
    stars: 5,
    text: "I recently completed one month of therapy at Arise Therapy for my back pain, and I had a really good experience. The staff was very friendly, supportive, and understanding throughout the sessions. Especially Dr. Kamlesh was amazing. He has a very calm and friendly nature and knows how to make patients feel comfortable and relaxed. He listened to my concerns patiently and guided me properly throughout the therapy. Overall, I’m really happy with the care and treatment I received at Arise Therapy and would definitely recommend it to others.",
  },
  {
    name: "D.R Jangid",
    stars: 5,
    text: "Highly recommended! The physiotherapists here are incredibly knowledgeable and helped me recover from my chronic back pain much faster than I expected.",
  },
  {
    name: "Shooter Aayush",
    stars: 5,
    text: "I had a great experience at arise physiotherapy clinic for my back pain by dr Kamlesh. Such a nice physio",
  },
  {
    name: "Manjeet Singh",
    stars: 5,
    text: "Bhdiyaa lga therapy leke mera knee pain mai ekdm improvement h oor ab ache se saare work kr skta hu",
  },
];

function initials(name: string) {
  const parts = name.replace(/\./g, " ").trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  // Auto-scroll, looping seamlessly over the duplicated list.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!pausedRef.current) el.scrollLeft += dt * 0.05;
      const half = el.scrollWidth / 2;
      if (el.scrollLeft >= half) el.scrollLeft -= half;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const scrollByCard = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    const card = (el.querySelector("[data-review-card]") as HTMLElement | null)?.offsetWidth ?? 400;
    // Keep position within the first copy so both directions can loop.
    if (dir === -1 && el.scrollLeft < card + 20) el.scrollLeft += half;
    el.scrollBy({ left: dir * (card + 20), behavior: "smooth" });
  }, []);

  return (
    <section id="reviews" className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center lg:mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-mint mb-5">
            — Patient Reviews
          </div>
          <h2 className="font-display text-4xl leading-[1.05] lg:text-6xl">
            What our patients <span className="italic text-gradient-mint">say</span>.
          </h2>
        </div>
      </div>

      <div
        className="relative"
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
        onFocus={() => (pausedRef.current = true)}
        onBlur={() => (pausedRef.current = false)}
      >
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => scrollByCard(-1)}
          className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mint/40 bg-surface-elevated/90 text-mint shadow-lg backdrop-blur transition hover:bg-mint hover:text-background sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => scrollByCard(1)}
          className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mint/40 bg-surface-elevated/90 text-mint shadow-lg backdrop-blur transition hover:bg-mint hover:text-background sm:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div
          ref={trackRef}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        >
        <div className="flex w-max gap-5 py-2">
          {[...reviews, ...reviews].map((r, i) => (
            <div
              key={`${r.name}-${i}`}
              data-review-card
              aria-hidden={i >= reviews.length}
              className="group relative flex min-h-[340px] w-[330px] shrink-0 flex-col overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-elevated to-surface p-7 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)] transition-all duration-500 hover:-translate-y-1 hover:border-mint/50 sm:min-h-[360px] sm:w-[440px] sm:p-8"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-mint to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-mint/10 blur-3xl" />
              <Quote
                className="absolute right-6 top-6 h-14 w-14 rotate-180 fill-mint/10 text-mint/20"
                aria-hidden="true"
              />

              <div
                className="relative flex gap-1"
                role="img"
                aria-label={`${r.stars} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className={`h-5 w-5 ${
                      s < r.stars ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"
                    }`}
                  />
                ))}
              </div>

              <p className="relative mt-5 line-clamp-6 flex-1 text-[15px] leading-relaxed text-foreground/85 sm:text-base">
                <span className="mr-0.5 font-display text-3xl leading-none text-mint">“</span>
                {r.text}
                <span className="ml-0.5 font-display text-3xl leading-none text-mint">”</span>
              </p>

              <div className="relative mt-6 flex items-center gap-4 border-t border-border pt-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-mint/40 bg-gradient-to-br from-mint/25 to-mint/5 font-display text-xl text-mint shadow-[0_0_25px_oklch(0.70_0.27_25/0.25)]">
                  {initials(r.name)}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-display text-xl leading-tight">{r.name}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-mint">
                    Verified Patient
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
