// Promotion Hub content. Prices and package contents come from the owner's brief.
export const contact = {
  brand: "Promotion Hub",
  tagline: "Your Neighborhood Social Media Partner",
  address: "1st Floor, VNDMedia Group, Anna Nagar, Palani",
  website: "www.promotionhub.co.in",
  email: "enquiries@promotionhub.co.in",
  phones: ["88255 16550", "88255 08237"],
  whatsapp: "918825516550",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
] as const;

export const includedInEvery = [
  "Professional Video Production",
  "Video Script Writing",
  "Video Editing",
  "Social Media Account Handling",
  "Monthly Content Planning",
  "Video Publishing & Scheduling",
  "Monthly Performance Report",
] as const;

export type GrowthPackage = {
  name: string;
  videosPerMonth: number;
  videosPerWeek: number;
  price: number;
  extras: string[];
  featured?: true;
};

export const packages: GrowthPackage[] = [
  { name: "Bronze", videosPerMonth: 8, videosPerWeek: 2, price: 20000, extras: ["Comment Automation"] },
  {
    name: "Silver",
    videosPerMonth: 12,
    videosPerWeek: 3,
    price: 25000,
    extras: ["Custom Comment Automation", "Posting Calendar"],
  },
  {
    name: "Gold",
    videosPerMonth: 16,
    videosPerWeek: 4,
    price: 30000,
    featured: true,
    extras: ["Custom Comment Automation", "Business WhatsApp Optimization", "Posting Calendar"],
  },
  {
    name: "Diamond",
    videosPerMonth: 20,
    videosPerWeek: 5,
    price: 35000,
    extras: [
      "Custom Comment Automation",
      "Posting Calendar",
      "Business WhatsApp Optimization",
      "Google My Business Optimization",
    ],
  },
  {
    name: "Platinum",
    videosPerMonth: 24,
    videosPerWeek: 6,
    price: 40000,
    extras: [
      "Custom Comment Automation",
      "Posting Calendar",
      "Business WhatsApp Optimization",
      "Google My Business Optimization",
      "Google Review Management System",
    ],
  },
];

export const aboutContent = {
  eyebrow: "About Promotion Hub",
  lead: "Promotion Hub is a full-service social media and video marketing partner from VNDMedia Group in Anna Nagar, Palani. We help local and growing businesses turn everyday expertise into scroll-stopping content that builds trust and brings real customer enquiries.",
  detail:
    "Instead of juggling freelancers for shoots, edits, captions and posting, our team handles your entire monthly pipeline—from content planning and script writing to studio-grade video production, scheduled publishing and clear performance reporting.",
  pillars: [
    {
      label: "End-to-End Production",
      description: "Scripting, filming, editing and account handling under one roof.",
    },
    {
      label: "Consistent Cadence",
      description: "Planned monthly calendars delivering 8 to 24 videos like clockwork.",
    },
    {
      label: "Measurable Growth",
      description: "Focused on local reach, WhatsApp leads and monthly analytics.",
    },
  ],
} as const;

export const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
