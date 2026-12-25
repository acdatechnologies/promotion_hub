import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageLayout } from "@/components/site/PageLayout";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { PageHeader } from "@/components/site/shared";
import { WhyUs } from "@/components/site/WhyUs";

const title = "About Promotion Hub — Digital Marketing & Promotion Agency in Palani";
const description =
  "Meet Promotion Hub by VND Media Group in Anna Nagar, Palani — your dedicated video production, brand promotion, and digital marketing partner.";
const canonicalUrl = "https://www.promotionhub.co.in/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="A VND Media Group Company"
        sub="Making businesses discoverable through creative content, strategic social media management and meaningful brand promotions."
        image="/images/about-team.jpg"
        imageAlt="Promotion Hub creative team"
      >
        Your Neighborhood <span className="serif-accent">Social Media Partner</span>
      </PageHeader>
      <About />
      <ProcessSteps />
      <WhyUs />
      <CtaBanner />
    </PageLayout>
  );
}
