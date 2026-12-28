import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  HandHeart,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Star,
  Utensils,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";
import burger from "@/assets/hero-burger.jpg.asset.json";
import interior from "@/assets/interior.jpg.asset.json";
import counter from "@/assets/counter.jpg.asset.json";
import drinks from "@/assets/drinks.jpg.asset.json";
import logo from "@/assets/snackioz-logo.jpg.asset.json";
import { Header, Logo } from "@/components/site/Header";
import { MenuSection } from "@/components/site/MenuSection";
import { Gallery } from "@/components/site/Gallery";
import { navLinks, reviews, site } from "@/lib/site";

const title = "Cafe Snackioz — Burgers, Pizza & Shakes in Rohini, New Delhi";
const description =
  "Cafe Snackioz in Vijay Vihar, Rohini serves crispy burgers, pizzas, wraps, snacks, mojitos and shakes. Open daily 3–11 PM. Call +91 7503786317.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Cafe Snackioz",
  slogan: site.tagline,
  telephone: "+917503786317",
  priceRange: "₹",
  servesCuisine: ["Burgers", "Pizza", "Fast Food", "Beverages"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 1, House No. 189, Ground Floor, Vijay Vihar Phase I, Block E, Sector 4, Rohini",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110085",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "15:00",
      closes: "23:00",
    },
  ],
  hasMap: site.mapsHref,
  sameAs: ["https://www.instagram.com/snackioz"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

const strengths = [
  {
    icon: Star,
    title: `Rated ${site.rating.value} on Google`,
    text: `Across ${site.rating.count} Google reviews, guests keep coming back to the same things: the taste, the people and the price.`,
  },
  {
    icon: Sparkles,
    title: "Neat and clean",
    text: "“Very neat and clean cafe” is how one guest put it — a tidy, comfortable space to sit down and eat.",
  },
  {
    icon: Wallet,
    title: "Easy on the pocket",
    text: "Reviewers call the food tasty and reasonably priced, and Google lists us in its most affordable bracket.",
  },
  {
    icon: HandHeart,
    title: "Polite, friendly service",
    text: "Guests mention good service and polite behaviour from the team behind the counter.",
  },
  {
    icon: Utensils,
    title: "Something for everyone",
    text: "Veg and chicken burgers, pizzas, wraps, loaded fries, six mojitos and a dozen shakes.",
  },
  {
    icon: UtensilsCrossed,
    title: "Sit in or take away",
    text: "Grab a table with friends and family, or call ahead and pick up your order on the way home.",
  },
] as const;

function SectionLabel({ children }: { children: string }) {
  return <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{children}</p>;
}

function Index() {
  return (
    <div className="pb-20 md:pb-0">
      <Header />
      <main>
        {/* HERO */}
        <section id="home" className="scroll-mt-20 overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-walnut">
                <span className="size-2 rounded-full bg-primary" />
                {site.tagline}
              </p>
              <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
                Good Food.
                <br />
                Great Vibes.
                <br />
                <span className="text-primary">Happy Moments.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground">
                Welcome to Cafe Snackioz — a place to enjoy delicious bites, refreshing moments and good
                times.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
                >
                  Explore Our Menu <ArrowRight className="size-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-card px-7 py-3.5 text-base font-semibold transition-colors hover:border-charcoal"
                >
                  <MapPin className="size-4" /> Find Our Cafe
                </a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6 text-sm">
                <div>
                  <dt className="text-muted-foreground">Google rating</dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-display text-xl font-semibold">
                    <Star className="size-4 fill-primary text-primary" /> {site.rating.value}
                    <span className="text-sm font-normal text-muted-foreground">
                      ({site.rating.count} reviews)
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Open daily</dt>
                  <dd className="mt-1 font-display text-xl font-semibold">{site.hours.time}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Find us in</dt>
                  <dd className="mt-1 font-display text-xl font-semibold">Vijay Vihar, Rohini</dd>
                </div>
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -right-6 -top-6 hidden h-full w-full rounded-[2.5rem] bg-sand lg:block" />
              <img
                src={burger.url}
                alt="Crispy chicken burger with melted cheese on a wooden cafe table"
                fetchPriority="high"
                width={1122}
                height={1402}
                className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-lift"
              />
              <div className="absolute -bottom-5 -left-3 rounded-2xl bg-charcoal px-5 py-4 text-charcoal-foreground shadow-lift sm:-left-8">
                <p className="text-xs uppercase tracking-[0.18em] text-charcoal-foreground/70">House favourite</p>
                <p className="mt-1 font-display text-lg font-semibold">Snackioz Special Burger</p>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <div className="relative">
              <img
                src={interior.url}
                alt="Cafe seating with orange banquette, wooden tables and hanging greenery"
                loading="lazy"
                className="aspect-[3/2] w-full rounded-3xl object-cover shadow-soft"
              />
              <img
                src={counter.url}
                alt="Wooden cafe counter with plants"
                loading="lazy"
                className="absolute -bottom-10 right-4 hidden aspect-[4/5] w-40 rounded-2xl border-4 border-background object-cover shadow-lift sm:block lg:-right-8 lg:w-48"
              />
            </div>
            <div>
              <SectionLabel>About Us</SectionLabel>
              <h2 className="mt-3 text-4xl font-bold sm:text-5xl">More Than Just a Cafe</h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Cafe Snackioz is a neighbourhood cafe on the ground floor of Vijay Vihar Phase I in Rohini —
                cream walls, orange seats, warm lights and a splash of green overhead. It's the kind of
                place where families share a pizza, friends split loaded fries, and someone always orders
                one more mojito.
              </p>
              <p className="mt-4 text-muted-foreground">
                Burgers are what we're known for, but the kitchen doesn't stop there: freshly baked pizzas,
                wraps, chicken popcorn, cooling mojitos and thick shakes all come out of the same counter.
                Simple food, made to be enjoyed together.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Indoor seating for groups", "Veg and non-veg menu", "Open every day", "Takeaway available"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 text-sm font-medium">
                      <span className="size-2 shrink-0 rounded-full bg-primary" /> {t}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </section>

        <MenuSection />

        {/* WHY */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="max-w-xl">
              <SectionLabel>Why Choose Snackioz?</SectionLabel>
              <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Good Food. Better Moments.</h2>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {strengths.map(({ icon: Icon, title: t, text }) => (
                <li key={t} className="rounded-3xl border border-border/70 bg-card p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-walnut">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="bg-card">
          <Gallery />
        </div>

        {/* REVIEWS */}
        <section className="bg-charcoal py-20 text-charcoal-foreground lg:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Reviews</p>
                <h2 className="mt-3 text-4xl font-bold sm:text-5xl">What People Love About Snackioz</h2>
                <div className="mt-8 flex items-end gap-4">
                  <p className="font-display text-7xl font-extrabold leading-none">{site.rating.value}</p>
                  <div className="pb-1">
                    <div className="flex gap-1" role="img" aria-label={`${site.rating.value} out of 5 stars`}>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="size-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="mt-1.5 text-sm text-charcoal-foreground/70">
                      {site.rating.count} reviews on Google
                    </p>
                  </div>
                </div>
                <a
                  href={site.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Read all reviews on Google <ArrowRight className="size-4" />
                </a>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2">
                {reviews.map((r, i) => (
                  <li
                    key={r}
                    className={`rounded-3xl border border-charcoal-foreground/10 bg-charcoal-foreground/5 p-6 ${i === 0 ? "sm:col-span-2" : ""}`}
                  >
                    <blockquote className={`font-display leading-snug ${i === 0 ? "text-2xl" : "text-lg"}`}>
                      “{r}”
                    </blockquote>
                    <p className="mt-4 text-xs uppercase tracking-[0.18em] text-charcoal-foreground/60">
                      Google review
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="max-w-xl">
              <SectionLabel>Location & Contact</SectionLabel>
              <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Come Visit Cafe Snackioz</h2>
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="rounded-3xl bg-card p-7 shadow-soft sm:p-9">
                <dl className="space-y-7">
                  <div className="flex gap-4">
                    <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <dt className="font-display text-lg font-semibold">Address</dt>
                      <dd className="mt-1 text-muted-foreground">
                        <address className="not-italic">
                          {site.addressLines.map((l) => (
                            <span key={l} className="block">
                              {l}
                            </span>
                          ))}
                        </address>
                        <span className="mt-1 block text-sm">{site.landmark}</span>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Clock className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <dt className="font-display text-lg font-semibold">Opening hours</dt>
                      <dd className="mt-1 text-muted-foreground">
                        {site.hours.days}
                        <span className="block font-medium text-foreground">{site.hours.time}</span>
                        <span className="mt-1 block text-sm">As listed on Google — call ahead for an early visit.</span>
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Phone className="mt-1 size-5 shrink-0 text-primary" />
                    <div>
                      <dt className="font-display text-lg font-semibold">Phone</dt>
                      <dd className="mt-1">
                        <a href={site.phoneHref} className="font-medium underline-offset-4 hover:text-primary hover:underline">
                          {site.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-9 grid gap-3 sm:grid-cols-2">
                  <a
                    href={site.directionsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                  >
                    <Navigation className="size-4" /> Get Directions
                  </a>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 text-sm font-semibold text-charcoal-foreground"
                  >
                    <Phone className="size-4" /> Call Now
                  </a>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-5 py-3 text-sm font-semibold hover:border-charcoal sm:col-span-2"
                  >
                    <MessageCircle className="size-4" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="min-h-[360px] overflow-hidden rounded-3xl bg-muted">
                <iframe
                  title="Map showing Cafe Snackioz in Vijay Vihar, Rohini"
                  src={site.mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="size-full min-h-[360px] border-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INSTAGRAM */}
        <section className="bg-card py-20 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <SectionLabel>Instagram</SectionLabel>
              <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Follow the Snackioz Experience</h2>
              <p className="mt-5 max-w-md text-muted-foreground">
                Party nights, family tables, festive specials and plenty of burgers — see what's happening
                at the cafe and say hello.
              </p>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-base font-semibold text-charcoal-foreground transition-colors hover:bg-primary"
              >
                <Instagram className="size-5" /> Follow Us on Instagram
              </a>
            </div>
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Open @snackioz on Instagram"
              className="group relative block overflow-hidden rounded-3xl"
            >
              <img
                src={drinks.url}
                alt="Mojitos and a shake on a cafe table"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-2xl bg-background/95 p-4 backdrop-blur-sm">
                <img src={logo.url} alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="font-display text-xl font-semibold">{site.instagramHandle}</p>
                  <p className="truncate text-sm text-muted-foreground">Cafe Snackioz · {site.tagline}</p>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-5 py-20 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-walnut px-6 py-16 text-center text-charcoal-foreground sm:px-12 lg:py-20">
            <h2 className="text-4xl font-bold sm:text-6xl">Ready for a Snackioz Break?</h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-charcoal-foreground/80">
              Explore the menu, discover the cafe and plan your next visit.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground"
              >
                Explore Menu <ArrowRight className="size-4" />
              </a>
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal-foreground/40 px-7 py-3.5 font-semibold hover:bg-charcoal-foreground hover:text-walnut"
              >
                <MapPin className="size-4" /> Find Us on Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-charcoal text-charcoal-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <Logo />
            <p className="mt-4 font-display text-lg text-primary">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal-foreground/60">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal-foreground/60">Visit</h3>
            <address className="mt-4 space-y-0.5 text-sm not-italic text-charcoal-foreground/85">
              {site.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-charcoal-foreground/85">
              {site.hours.days}
              <span className="block">{site.hours.time}</span>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-charcoal-foreground/60">Connect</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-primary">
                  <Phone className="size-4" /> {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={site.mapsHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                  <MapPin className="size-4" /> Google Maps
                </a>
              </li>
              <li>
                <a href={site.instagramHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
                  <Instagram className="size-4" /> {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-charcoal-foreground/10">
          <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-charcoal-foreground/60 lg:px-8">
            © {new Date().getFullYear()} Cafe Snackioz. All rights reserved.
          </p>
        </div>
      </footer>

      {/* MOBILE ACTION BAR */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-background/95 backdrop-blur-md md:hidden"
      >
        {[
          { href: site.phoneHref, label: "Call", icon: Phone, ext: false },
          { href: site.whatsappHref, label: "WhatsApp", icon: MessageCircle, ext: true },
          { href: site.directionsHref, label: "Directions", icon: Navigation, ext: true },
          { href: "#menu", label: "Menu", icon: Utensils, ext: false },
        ].map(({ href, label, icon: Icon, ext }) => (
          <a
            key={label}
            href={href}
            {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${label === "Menu" ? "bg-primary text-primary-foreground" : ""}`}
          >
            <Icon className="size-5" /> {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
