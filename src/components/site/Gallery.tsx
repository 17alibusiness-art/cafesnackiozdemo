import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import burger from "@/assets/hero-burger.jpg.asset.json";
import pizza from "@/assets/pizza.jpg.asset.json";
import snacks from "@/assets/snacks.jpg.asset.json";
import wrap from "@/assets/wrap.jpg.asset.json";
import drinks from "@/assets/drinks.jpg.asset.json";
import interior from "@/assets/interior.jpg.asset.json";
import counter from "@/assets/counter.jpg.asset.json";

const photos = [
  { src: interior.url, alt: "Orange banquette seating and wooden tables", span: "col-span-2 row-span-2" },
  { src: burger.url, alt: "Crispy chicken burger with cheese and fries", span: "row-span-2" },
  { src: drinks.url, alt: "Mojitos and a chocolate shake", span: "" },
  { src: pizza.url, alt: "Tandoori paneer pizza", span: "" },
  { src: counter.url, alt: "Wooden counter with plants and pendant lights", span: "row-span-2" },
  { src: snacks.url, alt: "Chicken popcorn and peri peri fries", span: "col-span-2" },
  { src: wrap.url, alt: "Chicken tandoori wrap", span: "" },
] as const;

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : photos[index];

  return (
    <section id="gallery" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Gallery</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">A Little Peek Inside Snackioz</h2>
        </div>
        <ul className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[180px] md:grid-cols-4 md:gap-4">
          {photos.map((p, i) => (
            <li key={p.src} className={p.span}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View photo: ${p.alt}`}
                className="group block size-full overflow-hidden rounded-2xl bg-muted focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={current !== undefined} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent className="max-w-3xl border-0 bg-charcoal p-2 text-charcoal-foreground sm:rounded-3xl">
          <DialogTitle className="sr-only">Photo</DialogTitle>
          <DialogDescription className="sr-only">{current?.alt}</DialogDescription>
          {current && (
            <figure>
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[78vh] w-full rounded-2xl object-contain"
              />
              <figcaption className="px-3 py-3 text-sm text-charcoal-foreground/80">{current.alt}</figcaption>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
