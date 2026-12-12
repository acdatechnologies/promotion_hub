import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Industries } from "@/components/site/Industries";
import { Navbar } from "@/components/site/Navbar";
import { Packages } from "@/components/site/Packages";
import { Services } from "@/components/site/Services";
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
  const [selectedPackage, setSelectedPackage] = useState("");

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <Packages onChoose={setSelectedPackage} />
        <WhyUs />
        <CtaBanner />
        <Contact selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
      </main>
      <Footer />
    </div>
  );
}
