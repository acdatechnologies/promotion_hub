import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

import { ensureGsap, gsap, prefersReducedMotion } from "@/lib/gsap-motion";
import { contact, navLinks } from "@/lib/site-data";
import { BrandMark } from "./shared";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ensureGsap() || prefersReducedMotion() || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-footer-col]", {
        y: 22,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 92%",
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="border-t border-border bg-background/88 px-5 pt-10 pb-6 backdrop-blur-md sm:px-8 sm:pt-12 sm:pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div data-footer-col="">
          <Link to="/" className="inline-flex items-center gap-3">
            <BrandMark className="size-10" />
            <span className="text-lg font-extrabold tracking-tight">
              Promotion <span className="serif-accent text-xl">Hub</span>
            </span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {contact.tagline}. Full-service video production, content planning, and social media
            management from VNDMedia Group.
          </p>
        </div>

        <div data-footer-col="">
          <h3 className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">Pages</h3>
          <nav aria-label="Footer" className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div data-footer-col="">
          <h3 className="text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">Reach Us</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />
              <span>{contact.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-amber" aria-hidden="true" />
              <span>
                {contact.phones.map((phone, i) => (
                  <span key={phone}>
                    {i > 0 ? " / " : null}
                    <a href={`tel:+91${phone.replace(/\s/g, "")}`} className="hover:text-foreground hover:underline">
                      {phone}
                    </a>
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-amber" aria-hidden="true" />
              <a href={`mailto:${contact.email}`} className="break-all hover:text-foreground hover:underline">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-border/70 pt-4 text-xs text-muted-foreground sm:mt-8 sm:flex-row sm:pt-5">
        <p>© {new Date().getFullYear()} {contact.brand} · VNDMedia Group</p>
      </div>
    </footer>
  );
}
