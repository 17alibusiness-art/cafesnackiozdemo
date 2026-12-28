import { useState } from "react";
import { Phone } from "lucide-react";
import burger from "@/assets/hero-burger.jpg.asset.json";
import pizza from "@/assets/pizza.jpg.asset.json";
import snacks from "@/assets/snacks.jpg.asset.json";
import wrap from "@/assets/wrap.jpg.asset.json";
import drinks from "@/assets/drinks.jpg.asset.json";
import { menu, site, type MenuCategory } from "@/lib/site";

const images: Record<MenuCategory["image"], string> = {
  burger: burger.url,
  pizza: pizza.url,
  snacks: snacks.url,
  wrap: wrap.url,
  drinks: drinks.url,
};

function Dot({ veg }: { veg: boolean }) {
  return (
    <span
      className={`mt-1.5 inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border-2 ${veg ? "border-veg" : "border-nonveg"}`}
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
    >
      <span className={`size-1.5 rounded-full ${veg ? "bg-veg" : "bg-nonveg"}`} />
    </span>
  );
}

export function MenuSection() {
  const [activeId, setActiveId] = useState(menu[0]?.id ?? "");
  const active = menu.find((c) => c.id === activeId) ?? menu[0];
  if (!active) return null;

  return (
    <section id="menu" className="scroll-mt-20 bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our Menu</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Discover Your Next Favourite Bite</h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Burgers, pizzas, wraps, crunchy snacks, mojitos and shakes — with plenty for both veg and
            non-veg cravings.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:px-0"
        >
          {menu.map((c) => {
            const selected = c.id === active.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                aria-selected={selected}
                aria-controls="menu-panel"
                onClick={() => setActiveId(c.id)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selected
                    ? "border-charcoal bg-charcoal text-charcoal-foreground"
                    : "border-border bg-background text-foreground/75 hover:border-primary hover:text-primary"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active.id}`}
          className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
        >
          <figure className="relative overflow-hidden rounded-3xl bg-muted lg:sticky lg:top-28 lg:self-start">
            <img
              key={active.id}
              src={images[active.image]}
              alt={`${active.label} at Cafe Snackioz`}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/85 to-transparent p-6 pt-16 text-charcoal-foreground">
              <p className="font-display text-2xl font-semibold">{active.label}</p>
              <p className="mt-1 text-sm text-charcoal-foreground/85">{active.blurb}</p>
            </figcaption>
          </figure>

          <div className="space-y-8">
            {active.groups.map((g) => (
              <div key={g.title}>
                <h3 className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.18em] text-walnut">
                  {g.title}
                  <span className="h-px flex-1 bg-border" />
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {g.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex gap-3 rounded-2xl border border-border/70 bg-background p-4 transition-shadow hover:shadow-soft"
                    >
                      <Dot veg={item.veg} />
                      <div className="min-w-0">
                        <p className="font-display text-base font-semibold leading-snug">{item.name}</p>
                        {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="flex flex-col gap-4 rounded-2xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Prices and today's availability are on the menu card at the cafe — or just give us a call.
              </p>
              <a
                href={site.phoneHref}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Phone className="size-4" /> Call to Order
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
