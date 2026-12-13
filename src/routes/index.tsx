import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Hero } from "@/components/site/Hero";
import { HomeFormats } from "@/components/site/HomeFormats";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { HomeIndustriesPreview } from "@/components/site/HomeIndustriesPreview";
import { HomeMetrics } from "@/components/site/HomeMetrics";
import { HomePackagesPreview } from "@/components/site/HomePackagesPreview";
import { HomeTestimonials } from "@/components/site/HomeTestimonials";
import { MeetingStorySection } from "@/components/site/MeetingStorySection";
import { PackageFaqs } from "@/components/site/PackageFaqs";
import { PageLayout } from "@/components/site/PageLayout";
import { ScrollExperience } from "@/components/site/ScrollExperience";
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
      <HomeMetrics />
      <ScrollExperience />
      <HomeHighlights />
      <HomeFormats />
      <HomeIndustriesPreview />
      <HomePackagesPreview />
      <WhyUs />
      <MeetingStorySection />
      <HomeTestimonials />
      <PackageFaqs />
      <CtaBanner />
    </PageLayout>
  );
}
