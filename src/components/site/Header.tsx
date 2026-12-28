import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import logo from "@/assets/snackioz-logo.jpg.asset.json";
import { navLinks, site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#home" className={`flex items-center gap-3 ${className}`} aria-label="Cafe Snackioz home">
      <img
        src={logo.url}
        alt="Cafe Snackioz logo"
        width={44}
        height={44}
        className="size-11 rounded-xl object-cover shadow-soft"
      />
      <span className="font-display text-lg leading-none font-bold tracking-tight">
        Cafe Snackioz
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#menu"
            className="hidden rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-charcoal-foreground transition-colors hover:bg-primary sm:inline-flex"
          >
            Explore Menu
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3.5 font-display text-lg font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="py-4">
              <a
                href={site.phoneHref}
                className="block rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Call {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
