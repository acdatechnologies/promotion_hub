import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Hero } from "@/components/site/Hero";
import { HomeChallenges } from "@/components/site/HomeChallenges";
import { HomeFormats } from "@/components/site/HomeFormats";
import { HomeGrowthPreview } from "@/components/site/HomeGrowthPreview";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { HomeProofStrip } from "@/components/site/HomeProofStrip";
import { PageLayout } from "@/components/site/PageLayout";
import { ProcessSteps } from "@/components/site/ProcessSteps";
import { WhyUs } from "@/components/site/WhyUs";

const title = "Promotion Hub — Your Neighborhood Social Media Partner";
const description =
  "Video production, content planning and social media management for local businesses. Growth packages from ₹20,000/month.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageLayout>
      <Hero />
      <HomeProofStrip />
      <HomeChallenges />
      <HomeHighlights />
      <HomeFormats />
      <ProcessSteps />
      <HomeGrowthPreview />
      <WhyUs />
      <CtaBanner />
    </PageLayout>
  );
}
