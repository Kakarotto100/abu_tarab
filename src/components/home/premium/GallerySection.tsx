import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Heading, useInView } from "./motion";
import { galleryPhotos, useWorkingPhotos } from "./photos";

const RATIOS = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/5]", "aspect-[5/6]", "aspect-[3/4]"];

function Tile({ src, index, ratio, onOpen, onBroken }: { src: string; index: number; ratio: string; onOpen: () => void; onBroken: () => void }) {
  const { ref, inView } = useInView<HTMLButtonElement>(0.1);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Open photo ${index + 1}`}
      style={{ transitionDelay: `${(index % 4) * 90}ms` }}
      className={`atx-tile group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 lg:mb-4 lg:rounded-3xl ${ratio} ${inView ? "is-in" : ""}`}
    >
      <img
        src={src}
        alt={`Property photo ${index + 1}`}
        loading="lazy"
        decoding="async"
        onError={onBroken}
        className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full border border-white/30 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
        <Expand className="size-4" />
      </span>
    </button>
  );
}

function Lightbox({ photos, index, onClose, onChange }: { photos: string[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const startX = useRef<number | null>(null);
  const total = photos.length;
  const go = (step: number) => onChange((index + step + total) % total);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, total, onClose, onChange]);

  const down = (e: PointerEvent) => {
    startX.current = e.clientX;
  };
  const up = (e: PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="atx-lightbox fixed inset-0 z-[120] flex flex-col bg-black/95 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 py-4 text-white">
        <span className="text-xs font-bold tracking-[0.25em] text-white/70">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full border border-white/25 transition-colors hover:border-primary hover:text-primary">
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 sm:px-16" style={{ touchAction: "pan-y" }} onPointerDown={down} onPointerUp={up}>
        <img key={photos[index]} src={photos[index]} alt={`Property photo ${index + 1}`} draggable={false} className="atx-lightbox-img max-h-full max-w-full rounded-xl object-contain" />
        {[-1, 1].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => go(step)}
            aria-label={step < 0 ? "Previous photo" : "Next photo"}
            className={`absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition-colors hover:border-primary hover:text-primary sm:grid ${step < 0 ? "left-4" : "right-4"}`}
          >
            {step < 0 ? <ChevronLeft className="size-6" /> : <ChevronRight className="size-6" />}
          </button>
        ))}
      </div>
      <p className="pb-6 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 sm:hidden">Swipe to browse</p>
    </div>
  );
}

export function GallerySection() {
  const { photos, onBroken } = useWorkingPhotos(galleryPhotos);
  const [open, setOpen] = useState<number | null>(null);
  if (!photos.length) return null;

  return (
    <section id="gallery" className="border-t border-white/5 bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-4 lg:px-10">
        <div className="px-1">
          <Heading eyebrow="Gallery" title="Our properties" accent="in pictures" intro="Real sites and finished homes. Tap any photo to view it full screen." />
        </div>
        <div className="mt-12 columns-2 gap-3 sm:columns-3 lg:columns-4 lg:gap-4">
          {photos.map((src, i) => (
            <Tile key={src} src={src} index={i} ratio={RATIOS[i % RATIOS.length]!} onOpen={() => setOpen(i)} onBroken={() => onBroken(src)} />
          ))}
        </div>
      </div>
      {open !== null && open < photos.length ? <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} /> : null}
    </section>
  );
}
