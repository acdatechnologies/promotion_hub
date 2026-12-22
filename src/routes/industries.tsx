import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Industries } from "@/components/site/Industries";
import { OurWork } from "@/components/site/OurWork";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHeader } from "@/components/site/shared";

const title = "Industries — Promotion Hub";
const description =
  "Custom video concepts and social media strategies for healthcare, retail, real estate, jewellery, fashion, education and more.";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Industries We Cover"
        sub="Different markets need different visual hooks. Explore how we tailor scripts, shoot styles and reels across 16+ business categories."
        image="/images/promo-3d-megaphone.jpg"
        imageAlt="3D golden megaphone representing local market reach"
      >
        Built for Every <span className="serif-accent">Local Market</span>
      </PageHeader>
      <Industries />
      <OurWork />
      <CtaBanner />
    </PageLayout>
  );
}
