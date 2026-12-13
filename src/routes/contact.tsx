import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/site/Contact";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHeader } from "@/components/site/shared";

const title = "Contact Us — Promotion Hub";
const description =
  "Reach Promotion Hub in Anna Nagar, Palani by phone, WhatsApp or enquiry form to start your monthly social media growth plan.";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    package: typeof search.package === "string" ? search.package : "",
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { package: initialPackage } = Route.useSearch();
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);

  useEffect(() => {
    if (initialPackage) setSelectedPackage(initialPackage);
  }, [initialPackage]);

  return (
    <PageLayout>
      <PageHeader
        eyebrow="Get In Touch"
        sub="Tell us about your business and goals. Our team in Anna Nagar, Palani will reply with a tailored content plan."
        image="/images/promo-3d-heart.jpg"
        imageAlt="3D golden social engagement heart representing customer enquiries"
      >
        Let's Grow <span className="serif-accent">Your Business</span>
      </PageHeader>
      <Contact selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
    </PageLayout>
  );
}
