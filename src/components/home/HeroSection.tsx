import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { heroSlides } from "@/lib/site-data";
import { Magnetic, prefersReducedMotion } from "@/components/home/premium/motion";

const SLATS = 5;
const pad = (n: number) => String(n).padStart(2, "0");

export function HeroSection() {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: 0 });
  const frameRef = useRef<HTMLDivElement>(null);
  const active = heroSlides[index]!;

  const show = (next: number) =>
    setSlide((s) => (next === s.index ? s : { index: next, previous: s.index }));

  // Warm the cache so a transition never reveals a half-loaded photo.
  useEffect(() => {
    heroSlides.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  const tilt = (e: PointerEvent) => {
    const el = frameRef.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", `${((e.clientX - r.left) / r.width - 0.5) * -18}px`);
    el.style.setProperty("--py", `${((e.clientY - r.top) / r.height - 0.5) * -18}px`);
  };
  const untilt = () => {
    frameRef.current?.style.setProperty("--px", "0px");
    frameRef.current?.style.setProperty("--py", "0px");
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#070605] pb-14 pt-24 lg:min-h-[100svh] lg:pb-10 lg:pt-28">
      <div aria-hidden className="atx-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="atx-glow pointer-events-none absolute -left-60 top-10 -z-10 size-[42rem]" />

      <div className="mx-auto grid max-w-[90rem] grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10">
        {/* ---------- Copy ---------- */}
        <div className="order-2 min-w-0 lg:order-1">
          <div className="atx-fade-up flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              <ShieldCheck className="size-3.5" /> Govt. Registered
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/60">Abbu Turab · Lahore</span>
          </div>

          <div className="mt-7 lg:min-h-[16rem]" aria-live="polite">
            <h1
              key={`title-${index}`}
              className="text-[clamp(2.4rem,4.4vw,4.6rem)] font-extrabold capitalize leading-[1.04] tracking-tight text-white"
            >
              {active.title.split(" ").map((word, i) => (
                <span key={`${word}-${i}`}>
                  <span className="atx-mask">
                    <span className="atx-mask-play" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
                      {word}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p
              key={`text-${index}`}
              className="atx-fade-up mt-6 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base lg:text-lg"
              style={{ animationDelay: "350ms" }}
            >
              {active.highlight}
            </p>
          </div>

          <div className="atx-fade-up mt-8 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "500ms" }}>
            <Magnetic>
              <Link to="/contact" className="atx-btn-gold group w-full">
                Request consultation
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/projects" className="atx-btn-line group w-full">
                View projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* ---------- Photo, shown clean inside a drawing-style frame ---------- */}
        <div className="order-1 min-w-0 lg:order-2">
          <div aria-hidden className="atx-dim-x mb-3 hidden items-center lg:flex">
            <span>DHA · Bahria Town · Lake City</span>
          </div>

          <div
            ref={frameRef}
            onPointerMove={tilt}
            onPointerLeave={untilt}
            className="atx-hero-frame relative aspect-[4/5] max-h-[66svh] w-full overflow-hidden rounded-[1.75rem] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(62svh,44rem)] lg:max-h-none lg:min-h-[26rem]"
          >
            <div className="atx-parallax absolute inset-0">
              <img src={heroSlides[previous]!.image} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
              <div key={index} className="absolute inset-0">
                {Array.from({ length: SLATS }, (_, i) => (
                  <img
                    key={i}
                    src={active.image}
                    alt={i === 0 ? active.title : ""}
                    aria-hidden={i > 0}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="atx-slat absolute inset-0 size-full object-cover"
                    style={
                      {
                        "--l": `${(100 / SLATS) * i}%`,
                        "--r": `${Math.max(0, 100 - (100 / SLATS) * (i + 1) - 0.15)}%`,
                        animationDelay: `${i * 90}ms`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </div>
            <span aria-hidden className="atx-corner left-4 top-4 border-l border-t" />
            <span aria-hidden className="atx-corner right-4 top-4 border-r border-t" />
            <span aria-hidden className="atx-corner bottom-4 left-4 border-b border-l" />
            <span aria-hidden className="atx-corner bottom-4 right-4 border-b border-r" />
          </div>

          {/* ---------- Thumbnails: the timer bar drives the autoplay ---------- */}
          <div className="atx-thumbs scrollbar-none mt-4 flex gap-3 overflow-x-auto pb-1">
            {heroSlides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                onClick={() => show(i)}
                aria-label={`Show slide ${i + 1}: ${s.title}`}
                aria-current={i === index}
                className={`group relative h-16 min-w-24 flex-1 overflow-hidden rounded-xl border transition-all duration-500 sm:h-20 ${
                  i === index ? "border-primary" : "border-white/10 opacity-55 hover:opacity-100"
                }`}
              >
                <img src={s.image} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-2 left-3 text-[10px] font-bold tracking-[0.2em] text-white">{pad(i + 1)}</span>
                {i === index ? (
                  <span
                    className="atx-timer absolute inset-x-0 bottom-0 h-[3px] bg-primary"
                    onAnimationEnd={() => show((index + 1) % heroSlides.length)}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
