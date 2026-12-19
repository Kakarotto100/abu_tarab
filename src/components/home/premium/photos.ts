import { useCallback, useMemo, useState } from "react";
import { heroSlides } from "@/lib/site-data";

/** Paths inside /public, as they appear in the repository. */
const fresh = ["/new/newImage1.jpeg", "/new/newImage2.jpeg"];

const gallery = [
  "IMG-20260726-WA0039.webp",
  "IMG-20260726-WA0040.jpg",
  // "IMG-20260726-WA0041.webp",
  "IMG-20260726-WA0042.webp",
  "IMG-20260726-WA0043.webp",
  "IMG-20260726-WA0044.webp",
  "IMG-20260726-WA0045.webp",
  "IMG-20260726-WA0046.jpg",
].map((file) => `/images/gallery/${file}`);

/** Photos shown in the gallery section. */
export const galleryPhotos: string[] = [...fresh, ...gallery];

/** Photos shown in the hero wall: the new ones plus whatever the old hero slides used. */
export const heroPhotos: string[] = Array.from(new Set([...galleryPhotos, ...heroSlides.map((s) => s.image)]));

/** Drops any photo that fails to load, so a wrong file name never shows a broken image. */
export function useWorkingPhotos(list: string[]) {
  const [broken, setBroken] = useState<ReadonlySet<string>>(() => new Set());
  const onBroken = useCallback(
    (src: string) => setBroken((prev) => (prev.has(src) ? prev : new Set(prev).add(src))),
    [],
  );
  const photos = useMemo(() => list.filter((p) => !broken.has(p)), [list, broken]);
  return { photos, onBroken };
}
