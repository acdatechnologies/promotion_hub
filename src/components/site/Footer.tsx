import { contact, navLinks } from "@/lib/site-data";
import { BrandMark } from "./shared";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <a href="#home" className="flex items-center gap-3">
          <BrandMark className="size-9" />
          <span className="font-extrabold tracking-tight">
            Promotion <span className="serif-accent text-lg">Hub</span>
          </span>
        </a>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">{link.label}</a>
          ))}
        </nav>
        <p className="text-sm text-muted-foreground">{contact.tagline}</p>
      </div>
    </footer>
  );
}
