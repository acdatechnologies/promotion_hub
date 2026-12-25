import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Industries } from "@/components/site/Industries";
import { OurWork } from "@/components/site/OurWork";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHeader } from "@/components/site/shared";

const title = "Industries We Promote in Palani — Video & Social Media Marketing | Promotion Hub";
const description =
  "Custom promotional video concepts and digital marketing strategies in Palani for healthcare, retail, real estate, jewellery, fashion, education, and more.";
const canonicalUrl = "https://www.promotionhub.co.in/industries";

export const Route = createFileRoute("/industries")({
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
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Industries We Cover"
        sub="Different markets need different visual hooks. Explore how we tailor scripts, shoot styles and reels across 16+ business categories."
        videoSrc="/videos/reel-03.mp4"
        videoTitle="Promotion Hub Showroom Spotlight Reel"
      >
        Built for Every <span className="serif-accent">Local Market</span>
      </PageHeader>
      <Industries />
      <OurWork />
      <CtaBanner />
    </PageLayout>
  );
}
