import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { BrandMark, PillRouterLink } from "./shared";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="truncate text-lg font-extrabold tracking-tight">
            Promotion <span className="serif-accent text-xl">Hub</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              activeOptions={{ exact: link.href === "/" }}
              activeProps={{ className: "text-foreground after:w-full" }}
              className="relative text-sm font-medium text-foreground/75 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-primary after:transition-all hover:text-foreground hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <PillRouterLink to="/contact" className="hidden px-5 py-2.5 sm:inline-flex" onClick={() => setOpen(false)}>
            Let's Talk
          </PillRouterLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-border bg-card lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={cn("border-t border-border/70 bg-background lg:hidden", !open && "hidden")}
      >
        <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                activeOptions={{ exact: link.href === "/" }}
                activeProps={{ className: "text-foreground font-bold" }}
                onClick={() => setOpen(false)}
                className="block border-b border-border/60 py-3.5 text-base font-medium text-foreground/75 last:border-0"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-3 pb-1">
            <PillRouterLink to="/contact" className="w-full py-3" onClick={() => setOpen(false)}>
              Let's Talk
            </PillRouterLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
