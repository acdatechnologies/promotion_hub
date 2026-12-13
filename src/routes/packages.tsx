import { createFileRoute } from "@tanstack/react-router";

import { CtaBanner } from "@/components/site/CtaBanner";
import { PackageFaqs } from "@/components/site/PackageFaqs";
import { Packages } from "@/components/site/Packages";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHeader } from "@/components/site/shared";

const title = "Growth Packages — Promotion Hub";
const description =
  "Monthly social media and video production packages starting at ₹20,000/month—Bronze, Silver, Gold, Diamond and Platinum.";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Growth Packages"
        sub="Transparent monthly plans from 8 to 24 videos per month. Every plan includes production, scripting, editing, publishing and reporting."
        image="/images/promo-3d-play.jpg"
        imageAlt="3D golden play button representing monthly video growth"
      >
        Plans Built to <span className="serif-accent">Scale With You</span>
      </PageHeader>
      <Packages />
      <PackageFaqs />
      <CtaBanner />
    </PageLayout>
  );
}
