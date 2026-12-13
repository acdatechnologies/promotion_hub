import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageLayout } from "@/components/site/PageLayout";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { PageHeader } from "@/components/site/shared";
import { WhyUs } from "@/components/site/WhyUs";

const title = "About Us — Promotion Hub";
const description =
  "Meet Promotion Hub by VNDMedia Group in Anna Nagar, Palani—your dedicated video production and social media marketing partner.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="About Promotion Hub"
        sub="A full-service social media and video marketing team from VNDMedia Group in Anna Nagar, Palani—built to help local businesses stand out online."
        image="/images/promo-3d-angel-horse.jpg"
        imageAlt="3D golden winged Pegasus representing brand elevation"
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
