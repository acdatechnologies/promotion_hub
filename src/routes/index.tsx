import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Hero } from "@/components/site/Hero";
import { HomeFormats } from "@/components/site/HomeFormats";
import { HomeHighlights } from "@/components/site/HomeHighlights";
import { HomeIndustriesPreview } from "@/components/site/HomeIndustriesPreview";
import { HomeMetrics } from "@/components/site/HomeMetrics";
import { HomePackagesPreview } from "@/components/site/HomePackagesPreview";
import { HomeTestimonials } from "@/components/site/HomeTestimonials";
import { OurWork } from "@/components/site/OurWork";
import { PackageFaqs } from "@/components/site/PackageFaqs";
import { PageLayout } from "@/components/site/PageLayout";
import { ScrollExperience } from "@/components/site/ScrollExperience";
import { WhyUs } from "@/components/site/WhyUs";
import { packageFaqs } from "@/lib/site-data";

const title = "Promotion Hub — Best Digital Marketing, Brand Promotion & Video Services in Palani";
const description =
  "Promotion Hub in Palani offers the best brand promotion, digital marketing, promotional video production, reels, and social media management for local businesses.";
const canonicalUrl = "https://www.promotionhub.co.in/";

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: packageFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
});

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: faqSchema,
      },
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
      <OurWork />
      <HomeIndustriesPreview />
      <HomePackagesPreview />
      <WhyUs />
      <HomeTestimonials />
      <PackageFaqs />
      <CtaBanner />
    </PageLayout>
  );
}
