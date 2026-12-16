import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs `callback` once per animation frame while the page scrolls or resizes. */
export function useScrollFrame(callback: () => void) {
  const saved = useRef(callback);
  saved.current = callback;

  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      saved.current();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
}

export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/** Fades and lifts its children the first time they scroll into view. */
export function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`atx-rise ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Headline whose words slide up out of a mask, one after another. */
function Words({ text, start, className = "" }: { text: string; start: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="atx-mask">
            <span className={`atx-mask-inner ${className}`} style={{ "--d": `${(start + i) * 70}ms` } as CSSProperties}>
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export function Heading({
  eyebrow,
  title,
  accent,
  intro,
  center = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  center?: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`atx-heading ${inView ? "is-in" : ""} ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-primary ${center ? "justify-center" : ""}`}>
        <span className="atx-rule h-px w-10 bg-primary" />
        {eyebrow}
      </p>
      <h2 className="mt-5 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
        <Words text={title} start={0} />
        {accent ? <Words text={accent} start={title.split(" ").length} className="atx-gold-text" /> : null}
      </h2>
      {intro ? (
        <p className={`mt-5 max-w-xl text-base leading-relaxed text-muted-foreground ${center ? "mx-auto" : ""}`}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Counts up to values such as 300, "300+" or "100%". */
export function CountUp({ value }: { value: string | number }) {
  const text = String(value);
  const match = text.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const { ref, inView } = useInView<HTMLSpanElement>(0.6);
  const [shown, setShown] = useState(0);
  const target = match ? Number(match[2]!.replace(/,/g, "")) : 0;

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setShown(target);
      return;
    }
    let frame = 0;
    const startedAt = performance.now();
    const step = (now: number) => {
      const t = clamp((now - startedAt) / 1800);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 4))));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return <span ref={ref}>{match ? `${match[1]}${shown}${match[3]}` : text}</span>;
}

/** Button wrapper that leans towards the cursor. */
export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={reset} className={`atx-magnetic ${className}`}>
      {children}
    </div>
  );
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`;
  });
  return <div ref={ref} aria-hidden className="atx-progressbar" />;
}
