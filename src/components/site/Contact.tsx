import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { contact, packages } from "@/lib/site-data";
import { BrandMark, Eyebrow, PillLink, pillClass } from "./shared";

const fieldClass = "h-12 rounded-xl border-border bg-background/70 px-4 text-base md:text-base";

export function Contact({
  selectedPackage,
  onPackageChange,
}: {
  selectedPackage: string;
  onPackageChange: (name: string) => void;
}) {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setSent(true);
      else toast.error("We couldn't send your message. Please try again or call us.");
    },
    onError: () => toast.error("We couldn't send your message. Please try again or call us."),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? "");
    const parsed = contactSchema.safeParse({
      name: read("name"),
      phone: read("phone"),
      email: read("email"),
      business: read("business"),
      city: read("city"),
      package: selectedPackage,
      message: read("message"),
      trap: read("company_website"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  const whatsappHref = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
    "Hi Promotion Hub, I'd like to know more about your social media packages.",
  )}`;

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden px-4 py-12 sm:px-8 sm:py-20 lg:py-28">
      <div className="glow pulse-glow top-0 -left-40 -z-10 size-[32rem] opacity-40" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="reveal">
          <Eyebrow>Contact</Eyebrow>
          <div className="mt-6 flex items-center gap-4">
            <BrandMark className="size-14" />
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Promotion Hub
              </h2>
              <p className="mt-1 text-muted-foreground">{contact.tagline}</p>
            </div>
          </div>

          <dl className="mt-10 space-y-5">
            <ContactRow icon={MapPin} label="Address">{contact.address}</ContactRow>
            <ContactRow icon={Globe} label="Website">
              <a href={`https://${contact.website}`} className="underline-offset-4 hover:underline">{contact.website}</a>
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              <a href={`mailto:${contact.email}`} className="break-all underline-offset-4 hover:underline">{contact.email}</a>
            </ContactRow>
            <ContactRow icon={Phone} label="Phone">
              {contact.phones.map((phone, i) => (
                <span key={phone}>
                  {i > 0 ? " / " : null}
                  <a href={`tel:+91${phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline">{phone}</a>
                </span>
              ))}
            </ContactRow>
          </dl>

          <PillLink href={whatsappHref} target="_blank" rel="noopener noreferrer" variant="ink" className="mt-9 px-7 py-3.5 text-base">
            <FaWhatsapp className="size-5 text-primary" aria-hidden="true" /> Chat on WhatsApp
          </PillLink>

          <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <iframe
              title="Promotion Hub location on Google Maps"
              src="https://www.google.com/maps?q=Anna+Nagar,+Palani,+Tamil+Nadu&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[16/10] w-full sepia-[0.25]"
            />
          </div>
        </div>

        <div className="reveal rounded-[2rem] border border-border bg-card p-6 shadow-lift sm:p-10">
          {sent ? (
            <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <span className="icon-tile size-16 rounded-full">
                <CheckCircle2 className="size-8" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-3xl font-extrabold tracking-tight">
                Thank you. <span className="serif-accent">Message received.</span>
              </h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Your enquiry has reached Promotion Hub. For anything urgent, call or WhatsApp us.
              </p>
              <button type="button" onClick={() => setSent(false)} className={pillClass("outline", "mt-7")}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h3 className="text-3xl font-extrabold tracking-tight">
                Tell us about <span className="serif-accent">your business</span>
              </h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors["name"]}>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} className={fieldClass} aria-invalid={!!errors["name"]} />
                </Field>
                <Field id="phone" label="Phone number" error={errors["phone"]}>
                  <Input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} className={fieldClass} aria-invalid={!!errors["phone"]} />
                </Field>
                <Field id="email" label="Email (optional)" error={errors["email"]}>
                  <Input id="email" name="email" type="email" autoComplete="email" maxLength={200} className={fieldClass} aria-invalid={!!errors["email"]} />
                </Field>
                <Field id="business" label="Business name (optional)" error={errors["business"]}>
                  <Input id="business" name="business" autoComplete="organization" maxLength={150} className={fieldClass} />
                </Field>
                <Field id="city" label="City" error={errors["city"]}>
                  <Input id="city" name="city" autoComplete="address-level2" maxLength={100} className={fieldClass} aria-invalid={!!errors["city"]} />
                </Field>
                <Field id="package" label="Package you're interested in" error={undefined}>
                  <select
                    id="package"
                    name="package"
                    value={selectedPackage}
                    onChange={(e) => onPackageChange(e.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-background/70 px-4 text-base focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden"
                  >
                    <option value="">Not sure yet</option>
                    {packages.map((pkg) => (
                      <option key={pkg.name} value={pkg.name}>{pkg.name}</option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="message" label="Message" error={errors["message"]}>
                <Textarea id="message" name="message" rows={5} maxLength={2000} className="rounded-xl border-border bg-background/70 px-4 py-3 text-base md:text-base" aria-invalid={!!errors["message"]} />
              </Field>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company_website">Leave this empty</label>
                <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
              </div>
              <button type="submit" disabled={mutation.isPending} className={pillClass("sun", "w-full py-4 text-base")}>
                {mutation.isPending ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, children }: { icon: typeof MapPin; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
      <span className="icon-tile size-11 rounded-full">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">{label}</dt>
        <dd className="mt-0.5 text-lg font-medium">{children}</dd>
      </div>
    </div>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      {children}
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
