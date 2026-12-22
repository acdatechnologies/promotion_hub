import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { PageLayout } from "@/components/site/PageLayout";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { Services } from "@/components/site/Services";
import { PageHeader } from "@/components/site/shared";

const title = "Services — Promotion Hub";
const description =
  "Video production, script writing, editing, social media account handling, scheduling and monthly performance reporting.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Our Services"
        sub="Content production, social media management, creative design, brand promotions, influencer marketing, organic growth and branding."
      >
        Everything Your Brand Needs to <span className="serif-accent">Show Up</span>
      </PageHeader>
      <Services />
      <ProcessSteps />
      <CtaBanner />
    </PageLayout>
  );
}
