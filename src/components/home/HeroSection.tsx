import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Magnetic, clamp, prefersReducedMotion, useScrollFrame } from "@/components/home/premium/motion";
import { heroPhotos, useWorkingPhotos } from "@/components/home/premium/photos";

const WORDS = ["dream home", "next plot", "investment", "renovation"];
const HEADLINE = [
  ["Property", "that"],
  ["stands", "apart."],
];
const RATIOS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[3/5]", "aspect-[4/5]", "aspect-[3/4]", "aspect-[5/6]"];
const TILES_PER_COPY = 8;

/** 3 columns on phones, more as the screen grows. */
function useColumnCount() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const update = () => setCount(window.innerWidth >= 1280 ? 6 : window.innerWidth >= 1024 ? 5 : window.innerWidth >= 640 ? 4 : 3);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return count;
}

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-bottom font-semibold text-primary">
      {WORDS.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== index}
          className={`[grid-area:1/1] transition-all duration-700 ease-out ${
            i === index ? "translate-y-0 opacity-100 blur-0" : "translate-y-3 opacity-0 blur-sm"
          }`}
        >
          {word}.
        </span>
      ))}
    </span>
  );
}

/** Columns of property photos that drift up and down forever. */
const PhotoWall = memo(function PhotoWall({ photos, count, onBroken }: { photos: string[]; count: number; onBroken: (src: string) => void }) {
  const columns = useMemo(
    () =>
      photos.length
        ? Array.from({ length: count }, (_, ci) =>
            Array.from({ length: TILES_PER_COPY }, (_, ti) => ({
              src: photos[(ci + ti * count) % photos.length]!,
              ratio: RATIOS[(ci * 3 + ti) % RATIOS.length]!,
            })),
          )
        : [],
    [photos, count],
  );

  return (
    <div className="atx-wall absolute inset-0 flex gap-2.5 overflow-hidden px-2.5 sm:gap-3 sm:px-3 lg:-inset-[18%] lg:-rotate-6 lg:gap-4 lg:px-0">
      {columns.map((tiles, ci) => (
        <div
          key={ci}
          className="atx-wall-col"
          data-dir={ci % 2 ? "down" : "up"}
          style={{ "--i": ci, "--dur": `${64 + ci * 9}s`, "--ph": `${ci * -11}s` } as CSSProperties}
        >
          <div className="atx-wall-track">
            {[...tiles, ...tiles].map((tile, ti) => (
              <div key={ti} className="pb-2.5 sm:pb-3 lg:pb-4">
                <div className={`${tile.ratio} atx-wall-tile overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 lg:rounded-3xl`}>
                  <img
                    src={tile.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    onError={() => onBroken(tile.src)}
                    className="size-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
});

export function HeroSection() {
  const { photos, onBroken } = useWorkingPhotos(heroPhotos);
  const count = useColumnCount();
  const wallRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  // Photos drift slower than the page, the text fades as you leave the hero.
  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    const y = Math.min(window.scrollY, 1400);
    if (wallRef.current) wallRef.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
    if (copyRef.current) {
      copyRef.current.style.transform = `translate3d(0, ${y * -0.08}px, 0)`;
      copyRef.current.style.opacity = String(clamp(1 - y / (window.innerHeight * 0.9)));
    }
  });

  let word = 0;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#070605] lg:justify-center">
      <div ref={wallRef} aria-hidden className="absolute inset-0 -z-20 will-change-transform">
        <PhotoWall photos={photos} count={count} onBroken={onBroken} />
      </div>
      <div aria-hidden className="atx-hero-fade absolute inset-0 -z-10" />

      {/* Floating glass tags that sit on top of the photos */}
      <div aria-hidden className="atx-float absolute left-4 top-[17%] z-0 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xl lg:left-[53%] lg:top-[22%]">
        <ShieldCheck className="size-3.5 text-primary" /> Govt. registered
      </div>
      <div aria-hidden className="atx-float absolute right-4 top-[29%] z-0 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-xl [animation-delay:-3s] lg:bottom-[20%] lg:right-12 lg:top-auto">
        <MapPin className="size-3.5 text-primary" /> Pakistan-wide
      </div>

      <div
        ref={copyRef}
        className="relative z-10 mx-auto w-full max-w-[90rem] px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-[46svh] lg:px-10 lg:py-36"
      >
        <div className="max-w-xl">
          <p className="atx-fade-up inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-primary backdrop-blur-md">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" /> Real estate &amp; construction
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.7rem,12.5vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            {HEADLINE.map((line, li) => (
              <span key={li} className="block">
                {line.map((w) => {
                  const d = word++ * 90 + 200;
                  return (
                    <span key={w}>
                      <span className="atx-mask">
                        <span className={`atx-mask-play ${li === 1 ? "atx-gold-text" : ""}`} style={{ "--d": `${d}ms` } as CSSProperties}>
                          {w}
                        </span>
                      </span>{" "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="atx-fade-up mt-5 max-w-md text-[15px] leading-relaxed text-white/75 sm:text-lg" style={{ animationDelay: "650ms" }}>
            Architecture, construction and real estate across Pakistan, handled by one accountable team for your <RotatingWord />
          </p>

          <div className="atx-fade-up mt-7 grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex" style={{ animationDelay: "800ms" }}>
            <Magnetic>
              <Link to="/contact" className="atx-btn-gold group h-14 w-full px-5 sm:px-8">
                Free consultation
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/projects" className="atx-btn-line group h-14 border-white/30 bg-black/25 px-6 backdrop-blur-md sm:px-8">
                Projects
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
