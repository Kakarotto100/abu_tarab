import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Clock,
  DraftingCompass,
  HardHat,
  Key,
  MapPin,
  Quote,
  Shield,
  Users,
} from "lucide-react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import {
  disciplines,
  leader,
  leaderPoints,
  projects,
  services,
  stats,
  testimonials,
} from "@/lib/site-data";
import { CountUp, Heading, Magnetic, Rise, clamp, prefersReducedMotion, useInView, useScrollFrame } from "./motion";

const pad = (n: number) => String(n).padStart(2, "0");

/* ============================================================
   1. Moving word band — drifts faster as you scroll
   ============================================================ */
const bandWords = ["Architecture", "Construction", "Interiors", "Renovation", "Finishing"];

export function MarqueeBand() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(() => {
    if (ref.current && !prefersReducedMotion()) {
      ref.current.style.transform = `translateX(${-(window.scrollY % 1200) * 0.25}px)`;
    }
  });

  return (
    <div aria-hidden className="relative overflow-hidden border-y border-primary/20 bg-primary py-5 text-primary-foreground">
      <div ref={ref}>
        <div className="atx-marquee" style={{ "--speed": "40s" } as CSSProperties}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {[...bandWords, ...bandWords].map((w, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
                  {w} <span className="size-2 rotate-45 bg-current" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   2. Statement that lights up word by word + numbers
   ============================================================ */
const statement =
  "We are a government-registered studio and construction firm in Lahore. One accountable team draws your home, builds it, finishes it and hands you the keys.";

export function ManifestoSection() {
  const ref = useRef<HTMLParagraphElement>(null);
  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = prefersReducedMotion() ? 1 : clamp((vh * 0.88 - r.top) / (r.height + vh * 0.33));
    const words = el.children;
    for (let i = 0; i < words.length; i++) {
      (words[i] as HTMLElement).style.opacity = i / words.length < p ? "1" : "0.16";
    }
  });

  return (
    <section className="relative overflow-hidden bg-[#070605] py-24 lg:py-40">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <p ref={ref} className="font-display text-3xl font-semibold leading-[1.3] tracking-tight text-white sm:text-4xl lg:text-[3.25rem]">
          {statement.split(" ").map((w, i) => (
            <span key={i} className="transition-opacity duration-300">
              {w}{" "}
            </span>
          ))}
        </p>

        <dl className="mt-20 grid border-t border-white/10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Rise key={s.label} delay={i * 140}>
              <div className="border-b border-white/10 py-10 sm:border-b-0 sm:pr-8">
                <dd className="atx-gold-text font-display text-6xl font-extrabold tracking-tighter lg:text-8xl">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-3 text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">{s.label}</dt>
              </div>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ============================================================
   3. Disciplines — panels that open wide on hover
   ============================================================ */
export function DisciplinesShowcase() {
  const [open, setOpen] = useState(0);
  return (
    <section id="disciplines" className="border-t border-white/5 bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-5 lg:px-10">
        <Heading eyebrow="What we build" title="Architecture, construction" accent="and finishing" intro="Open any discipline to see real work from our sites." />

        <Rise className="mt-14">
          <div className="flex flex-col gap-4 lg:h-[36rem] lg:flex-row">
            {disciplines.map((d, i) => {
              const isOpen = open === i;
              return (
                <Link
                  key={d.slug}
                  to="/work/$slug"
                  params={{ slug: d.slug }}
                  onPointerEnter={() => setOpen(i)}
                  onFocus={() => setOpen(i)}
                  className={`atx-accordion group relative min-h-[30rem] overflow-hidden rounded-[1.75rem] border lg:min-h-0 lg:basis-0 ${
                    isOpen ? "border-primary/60 lg:grow-[3.2]" : "border-white/10 lg:grow"
                  }`}
                >
                  <img
                    src={d.cover}
                    alt={d.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="size-5" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">{d.tagline}</p>
                    <h3 className="mt-2 text-2xl text-white lg:text-3xl">{d.title}</h3>
                    <div className={`atx-collapse ${isOpen ? "is-open" : ""}`}>
                      <div>
                        <p className="max-w-md pt-4 text-sm leading-relaxed text-white/70">{d.body}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {d.points.map((p) => (
                            <li key={p} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Rise>
      </div>
    </section>
  );
}

/* ============================================================
   4. Projects — cards that stack on top of each other
   ============================================================ */
export function ProjectsStack() {
  const list = projects.slice(0, 4);
  const cards = useRef<(HTMLElement | null)[]>([]);

  useScrollFrame(() => {
    if (prefersReducedMotion()) return;
    cards.current.forEach((card, i) => {
      const next = cards.current[i + 1];
      const inner = card?.firstElementChild as HTMLElement | null;
      if (!card || !inner) return;
      const p = next ? clamp(1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / card.offsetHeight) : 0;
      inner.style.transform = `scale(${1 - p * 0.07})`;
      inner.style.filter = `brightness(${1 - p * 0.55})`;
    });
  });

  return (
    <section id="projects" className="border-t border-white/5 bg-[#070605] py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Heading eyebrow="Current projects" title="Homes we are" accent="building now" intro="Active residential and renovation work in DHA, Bahria Town and Lake City." />
          <Link to="/projects" className="atx-btn-line group w-fit">
            View all projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14">
          {list.map((p, i) => (
            <article
              key={p.title}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="sticky mb-10 last:mb-0"
              style={{ top: `calc(5.5rem + ${i * 1.1}rem)` }}
            >
              <div className="grid h-[72svh] max-h-[40rem] min-h-[28rem] origin-top grid-rows-[3fr_2fr] overflow-hidden rounded-[2rem] border border-white/10 bg-card shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.8)] lg:grid-cols-[2fr_1fr] lg:grid-rows-1">
                <div className="relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title}, ${p.location}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between gap-4 overflow-hidden p-6 lg:p-10">
                  <span aria-hidden className="hidden font-display text-7xl font-extrabold text-white/10 lg:block">
                    {pad(i + 1)}
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
                      <MapPin className="size-3.5" /> {p.location}
                    </p>
                    <h3 className="mt-3 text-2xl leading-tight text-white lg:text-4xl">{p.title}</h3>
                    {p.description ? (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground lg:line-clamp-none">{p.description}</p>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   5. Services — big index with a photo that follows the cursor
   ============================================================ */
export function ServicesIndex() {
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const el = preview.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate3d(${e.clientX - r.left + 28}px, ${e.clientY - r.top - 110}px, 0)`;
  };

  return (
    <section id="services" className="overflow-hidden border-t border-white/5 bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Heading eyebrow="Our services" title="What we do" accent="best" />

        <div className="relative mt-14 border-t border-white/10" onPointerMove={follow} onPointerLeave={() => setHover(null)}>
          {services.map((s, i) => (
            <Rise key={s.slug} delay={i * 60}>
              <Link
                to="/services"
                hash={s.slug}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}
                className="atx-row group flex items-center gap-4 border-b border-white/10 py-6 lg:gap-10 lg:py-9"
              >
                <img src={s.image} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl object-cover lg:hidden" />
                <div className="min-w-0 flex-1 transition-transform duration-500 group-hover:translate-x-3 lg:flex lg:items-center lg:justify-between lg:gap-10">
                  <h3 className="text-xl text-white transition-colors group-hover:text-primary lg:text-4xl">{s.title}</h3>
                  <p className="mt-1 line-clamp-2 max-w-sm text-sm leading-relaxed text-muted-foreground lg:mt-0">{s.short}</p>
                </div>
                <ArrowUpRight className="size-6 shrink-0 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
              </Link>
            </Rise>
          ))}

          <div ref={preview} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block">
            <div className={`relative h-52 w-72 overflow-hidden rounded-2xl border border-primary/40 shadow-2xl transition-all duration-300 ${hover === null ? "scale-75 opacity-0" : "scale-100 opacity-100"}`}>
              {services.map((s, i) => (
                <img
                  key={s.slug}
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   6. Process — a gold line that draws itself as you scroll
   ============================================================ */
const steps = [
  { icon: ClipboardList, title: "Consultation", desc: "We learn your vision, your plot and your budget." },
  { icon: DraftingCompass, title: "3D design", desc: "You see your space before anything is built." },
  { icon: HardHat, title: "Construction", desc: "Careful execution with premium materials." },
  { icon: Key, title: "Handover", desc: "Your home, ready to move in." },
];

const promises = [
  { icon: Shield, title: "Government registered", desc: "Licensed and approved by major departments including LDA, DHA and Bahria Town." },
  { icon: Clock, title: "On-time delivery", desc: "Strict project management keeps your build on schedule." },
  { icon: Award, title: "Premium materials", desc: "High-grade materials and finishes that hold their value." },
  { icon: Users, title: "In-house team", desc: "Architects, structural engineers and interior designers working together." },
];

export function ProcessSection() {
  const ref = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = prefersReducedMotion() ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.2));
    el.style.setProperty("--p", String(p));
    setReached(p === 0 ? 0 : Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.05)));
  });

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#070605] py-20 lg:py-32">
      <div aria-hidden className="atx-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Heading eyebrow="How we work" title="From first sketch" accent="to your keys" center />

        <ol ref={ref} className="relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          <li aria-hidden className="atx-track absolute bottom-8 left-8 top-8 w-px lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-8 lg:h-px lg:w-auto">
            <span className="atx-track-fill" />
          </li>
          {steps.map((s, i) => {
            const on = i < reached;
            return (
              <li key={s.title} className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center">
                <span
                  className={`relative grid size-16 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                    on ? "atx-node-on border-primary bg-primary text-primary-foreground" : "border-white/15 bg-[#0d0b09] text-muted-foreground"
                  }`}
                >
                  <s.icon className="size-7" />
                </span>
                <div className={`transition-all duration-700 ${on ? "opacity-100" : "translate-y-2 opacity-35"}`}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-24 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((f, i) => (
            <div key={f.title} onPointerMove={spotlight} className="atx-spot group bg-[#0d0b09] p-8">
              <Rise delay={i * 110}>
                <f.icon className="size-8 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
                <h3 className="mt-6 text-lg text-white">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </Rise>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* ============================================================
   7. Leadership
   ============================================================ */
export function FounderSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const photo = useRef<HTMLImageElement>(null);

  useScrollFrame(() => {
    const img = photo.current;
    if (!img?.parentElement || prefersReducedMotion()) return;
    const r = img.parentElement.getBoundingClientRect();
    const offset = clamp((r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight, -0.5, 0.5);
    img.style.transform = `translateY(${offset * -40}px) scale(1.12)`;
  });

  return (
    <section id="leadership" className="border-t border-white/5 bg-background py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:px-8">
        <div ref={ref} className={`atx-reveal-photo relative mx-auto w-full max-w-md ${inView ? "is-in" : ""}`}>
          <div className="atx-photo-clip aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem]">
            <img ref={photo} src={leader.image} alt={leader.name} loading="lazy" className="size-full object-cover" />
          </div>
          <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-primary/30 bg-[#0d0b09]/90 p-5 text-center backdrop-blur-md">
            <h3 className="text-lg capitalize text-white">{leader.name}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-primary">
              {leader.role} · Since {leader.since}
            </p>
          </div>
        </div>

        <div>
          <Heading eyebrow="Leadership" title="The mind behind" accent="Abbu Turab" />
          <Rise delay={150}>
            <Quote className="mt-10 size-9 text-primary" />
            <p className="mt-4 text-lg leading-relaxed text-white sm:text-2xl">“{leader.quote}”</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {leaderPoints.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  <span className="min-w-0">{p}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="atx-btn-line group mt-10 w-fit">
              About us <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Rise>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   8. Registrations — two logo rails moving in opposite directions
   ============================================================ */
function toLogos(map: Record<string, unknown>, folder: string) {
  return Object.keys(map).map((path) => {
    const file = path.split("/").pop() ?? "";
    const name = file
      .replace(/\.(webp|png|jpe?g)$/i, "")
      .replace(/[-_]+/g, " ")
      .replace(/\bAND\b/gi, "&")
      .trim()
      .toUpperCase();
    return { name, src: `${folder}/${file}` };
  });
}

function LogoRail({ label, items, reverse = false }: { label: string; items: { name: string; src: string }[]; reverse?: boolean }) {
  if (!items.length) return null;
  // Repeat short lists so the rail is always wider than the screen.
  const filled = Array.from({ length: Math.ceil(8 / items.length) }, () => items).flat();

  return (
    <div className="mt-12">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.35em] text-muted-foreground">{label}</p>
      <div className="atx-fade-edges mt-5 overflow-hidden py-2">
        <div className={`atx-marquee ${reverse ? "atx-marquee-reverse" : ""}`} style={{ "--speed": `${filled.length * 4}s` } as CSSProperties}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
              {filled.map((r, i) => (
                <li key={`${r.name}-${i}`} className="w-44 shrink-0 pr-4 sm:w-56">
                  <figure className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition-colors duration-500 hover:border-primary/60">
                    <div className="flex h-24 items-center justify-center rounded-xl bg-white p-3">
                      <img src={r.src} alt={`${r.name} logo`} draggable={false} className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <figcaption className="mt-3 truncate text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/80">{r.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RegistrationsSection() {
  const government = toLogos(
    import.meta.glob("/public/images/logos/*.{webp,png,jpg,jpeg}", { eager: true, import: "default" }),
    "/images/logos",
  );
  const societies = toLogos(
    import.meta.glob("/public/images/Private Registered Center/*.{webp,png,jpg,jpeg}", { eager: true, import: "default" }),
    "/images/Private Registered Center",
  );

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#070605] py-20 lg:py-28">
      <div className="px-5">
        <Heading
          eyebrow="Registered and approved"
          title="Cleared to build"
          accent="where you live"
          intro="Approved to design, build and renovate in DHA, Bahria Town, Lake City, Citi Housing and other housing societies."
          center
        />
      </div>
      <LogoRail label="Government departments" items={government} />
      <LogoRail label="Private housing societies" items={societies} reverse />
    </section>
  );
}

/* ============================================================
   9. Testimonials — one large quote at a time
   ============================================================ */
export function VoicesSection() {
  const [index, setIndex] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section id="testimonials" className="border-t border-white/5 bg-background py-20 lg:py-32">
      <div ref={ref} className="mx-auto max-w-5xl px-5 text-center lg:px-8">
        <Heading eyebrow="Testimonials" title="What our clients" accent="say" center />
        <Quote aria-hidden className="mx-auto mt-12 size-12 text-primary" />

        {/* All quotes share one grid cell, so the height never jumps. */}
        <div className="mt-8 grid">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              aria-hidden={i !== index}
              className={`[grid-area:1/1] transition-all duration-700 ${i === index ? "opacity-100 blur-0" : "pointer-events-none translate-y-5 opacity-0 blur-sm"}`}
            >
              <blockquote className="font-display text-xl font-medium leading-relaxed text-white sm:text-3xl">{t.quote}</blockquote>
              <figcaption className="mt-8">
                <span className="block text-sm font-bold text-primary">{t.name}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review from ${t.name}`}
              aria-current={i === index}
              className={`relative grid size-12 place-items-center overflow-hidden rounded-full border font-display text-base font-bold transition-all duration-500 ${
                i === index ? "scale-110 border-primary bg-primary/15 text-primary" : "border-white/15 text-muted-foreground hover:border-primary/50"
              }`}
            >
              {t.name[0]}
              {i === index && inView ? (
                <span className="atx-timer absolute inset-x-0 bottom-0 h-[3px] bg-primary" onAnimationEnd={() => setIndex((index + 1) % testimonials.length)} />
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   10. Final call to action — a house that draws itself
   ============================================================ */
export function FinaleSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const lines = [
    "M20 330H780",
    "M90 330V170H380V330",
    "M70 170H400",
    "M380 330V90H700V330",
    "M360 90H720",
    "M130 210H230V285H130Z M180 210V285",
    "M275 330V215H340V330",
    "M420 130H660V200H420Z M500 130V200 M580 130V200",
    "M420 240H560V330 M420 240V330 M490 240V330",
    "M600 330V235H665V330",
    "M740 330V250 M740 250C700 250 700 190 740 190C780 190 780 250 740 250Z",
  ];

  return (
    <section className="relative isolate overflow-hidden border-t border-primary/20 bg-[#070605] pt-24 lg:pt-36">
      <div aria-hidden className="atx-grid pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="atx-glow pointer-events-none absolute bottom-0 left-1/2 -z-10 size-[56rem] -translate-x-1/2 translate-y-1/2" />

      <div className="px-5 text-center">
        <Heading
          eyebrow="Start your project"
          title="Ready to build your"
          accent="dream home?"
          intro="Whether you have a plot ready or just an idea, our architects and engineers will guide you."
          center
        />
        <Rise delay={200}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Magnetic>
              <Link to="/contact" className="atx-btn-gold group">
                Book a free consultation <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/projects" className="atx-btn-line">
                View our portfolio
              </Link>
            </Magnetic>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {["Free initial consultation", "Transparent pricing", "No hidden fees"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </Rise>
      </div>

      <div ref={ref} className={`atx-draw mx-auto mt-16 max-w-5xl px-5 ${inView ? "is-in" : ""}`}>
        <svg viewBox="0 0 800 340" fill="none" aria-hidden className="w-full text-primary/60">
          {lines.map((d, i) => (
            <path key={d} d={d} pathLength={1} stroke="currentColor" strokeWidth="1.5" style={{ transitionDelay: `${i * 180}ms` }} />
          ))}
        </svg>
      </div>
    </section>
  );
}
