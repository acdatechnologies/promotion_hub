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
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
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

export const homeHighlights = [
  {
    eyebrow: "About Us",
    title: "Built for Local Brands",
    description:
      "From VNDMedia Group in Anna Nagar, Palani—one dedicated team handling strategy, shoots, edits and publishing.",
    to: "/about",
    cta: "Meet Promotion Hub",
  },
  {
    eyebrow: "Services",
    title: "7 End-to-End Services",
    description:
      "Script writing, studio-grade production, editing, account handling, scheduling and monthly analytics.",
    to: "/services",
    cta: "Explore Services",
  },
  {
    eyebrow: "Industries",
    title: "16+ Market Verticals",
    description:
      "Tailored reels and visual hooks for clinics, showrooms, textiles, jewellery, real estate and more.",
    to: "/industries",
    cta: "View Industries",
  },
  {
    eyebrow: "Packages",
    title: "Plans from ₹20,000/mo",
    description:
      "Five transparent monthly packages delivering 8 to 24 videos per month with zero hidden agency fees.",
    to: "/packages",
    cta: "Compare Packages",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Plan",
    subtitle: "Monthly Content Calendar & Scripts",
    description:
      "Before each month starts, we lock in your campaign themes, trending hooks, offers and Tamil/English scripts tailored to your customers.",
  },
  {
    step: "02",
    title: "Create",
    subtitle: "On-Site Production & Crisp Editing",
    description:
      "Our crew visits on agreed shoot days with pro lighting and audio, then edits with clean cuts, captions, color grading and 2 revision rounds.",
  },
  {
    step: "03",
    title: "Publish",
    subtitle: "Scheduled Posting & Automation",
    description:
      "Approved reels go live right on schedule across Instagram, Facebook, YouTube Shorts and WhatsApp—backed by comment automation.",
  },
  {
    step: "04",
    title: "Measure",
    subtitle: "Monthly Performance Report",
    description:
      "Every month closes with a clear report on reach, engagement and lead trends so next month's content performs even stronger.",
  },
] as const;

export const packageFaqs = [
  {
    q: "How many shoot days are included per month?",
    a: "We batch-shoot your monthly videos efficiently on agreed shoot days at your business location, so your daily operations are never disrupted.",
  },
  {
    q: "Can we shoot videos in Tamil, English or both?",
    a: "Yes. Our scriptwriters and editors create content in Tamil, English or Tanglish—complete with on-screen captions matched to your local audience.",
  },
  {
    q: "Are revisions included if we want changes to an edit?",
    a: "Every video includes up to 2 revision rounds during editing before it is approved and scheduled for publishing.",
  },
  {
    q: "Can I upgrade or switch my package later?",
    a: "Yes, you can start with Bronze or Silver and scale up to Gold, Diamond or Platinum in any upcoming billing cycle as your campaigns grow.",
  },
] as const;

export const homeMetrics = [
  { value: "16+", label: "Local Industries", detail: "Clinics, textiles, jewellery & more" },
  { value: "8–24", label: "Videos / Month", detail: "Consistent weekly reels & shorts" },
  { value: "Tamil & Eng", label: "Scripts & Captions", detail: "Crafted for local audiences" },
  { value: "100%", label: "Done-For-You", detail: "Plan, shoot, edit & publish" },
] as const;

export const featuredIndustries = [
  { name: "Jewellery & Accessories", hook: "Macro sparkle & bridal showcases" },
  { name: "Fashion & Textiles", hook: "Lookbooks, draping & styling reels" },
  { name: "Healthcare & Wellness", hook: "Doctor explainers & clinic trust" },
  { name: "Real Estate & Construction", hook: "Site walkthroughs & launches" },
  { name: "Automobile", hook: "Showroom reveals & test-drive reels" },
  { name: "Furniture & Home Living", hook: "Space makeovers & craft stories" },
  { name: "Education & Training", hook: "Campus tours & student stories" },
  { name: "Beauty & Personal Care", hook: "Before-and-after & routine reels" },
] as const;

export const homeTestimonials = [
  {
    quote:
      "Before Promotion Hub, we posted once in two weeks. Now 16 reels go out every month on time, and walk-in customers actually mention seeing our bridal collection on Instagram.",
    author: "Karthik Raja",
    role: "Managing Partner · Jewellery Showroom, Palani",
    metric: "3x Monthly Reach",
  },
  {
    quote:
      "Their team handles the Tamil scripts, comes to our clinic for one batch shoot, and manages everything from editing to WhatsApp enquiry hooks. Zero headache for our doctors.",
    author: "Dr. Meenakshi Sundaram",
    role: "Founder · Dental & Skin Care Clinic",
    metric: "+140% WhatsApp Leads",
  },
  {
    quote:
      "Clean editing, consistent festival campaigns, and clear monthly reports. It feels like having an in-house media team without hiring four separate people.",
    author: "Senthil Kumar",
    role: "Director · Silk & Textile Store",
    metric: "12–20 Reels / Month",
  },
] as const;

export const homeStats = [
  { value: "8–24", label: "Videos Produced Monthly" },
  { value: "16+", label: "Local Industry Playbooks" },
  { value: "6", label: "Platforms Handled Daily" },
  { value: "2x", label: "Revision Rounds Per Edit" },
] as const;

export const homeChallenges = [
  {
    problem: "“No time to shoot between running my business.”",
    solutionTitle: "Batch-Shot on Your Schedule",
    solution:
      "We visit your showroom, clinic, or office on agreed shoot days and capture a full month of reels efficiently—no dancing or awkward trends required.",
  },
  {
    problem: "“Our posts get random views, not local enquiries.”",
    solutionTitle: "Built for Local Calls & Walk-Ins",
    solution:
      "We script in Tamil, English, or Tanglish around real offers, local discovery keywords, WhatsApp optimization, and Google My Business visibility.",
  },
  {
    problem: "“Managing separate freelancers is exhausting.”",
    solutionTitle: "One Team Under One Roof",
    solution:
      "Strategy, script writing, filming, editing, account handling, scheduled publishing, and monthly reports—all handled by VNDMedia Group in Palani.",
  },
] as const;

export const homeFormats = [
  {
    title: "Showroom & Product Spotlights",
    description: "Crisp walkthroughs, new-arrival reveals, and close-up product reels that bring foot traffic.",
  },
  {
    title: "Founder & Doctor Explainers",
    description: "Authority-building talking-head clips where we script every line so you speak with confidence.",
  },
  {
    title: "Festive & Offer Campaigns",
    description: "Timely promotional reels for seasonal sales, weekend specials, and local festival launches.",
  },
  {
    title: "Behind-the-Scenes & Craft",
    description: "Authentic process stories from your kitchen, workshop, or studio that build instant neighborhood trust.",
  },
  {
    title: "Customer FAQs & Trust Clips",
    description: "Short, clear answers to the exact questions buyers ask before visiting or messaging you.",
  },
  {
    title: "WhatsApp & Google Growth",
    description: "Comment automation, Business WhatsApp setup, and Google My Business optimization to capture leads.",
  },
] as const;

export const workReels = [
  {
    id: "DIToDL6yC4r",
    handle: "@promotionhub.inc",
    title: "SIGNATURE PRODUCTION",
    description: "High-impact visual storytelling filmed and edited to capture instant local attention.",
    tags: ["FEATURED", "PRODUCTION"],
    category: "Brand / Video Production",
    videoSrc: "/videos/reel-07.mp4",
    url: "https://www.instagram.com/reel/DIToDL6yC4r/?bqrl=M2Rjemx5dWhxcjA0",
    orientation: "portrait" as const,
  },
  {
    id: "DhIR_5Jz-WW",
    handle: "@promotionhub.inc",
    title: "PALANI STORY",
    description: "Local storytelling crafted to connect with neighborhood audiences and drive enquiries.",
    tags: ["LOCAL REACH", "STORYTELLING"],
    category: "Brand / Local Growth",
    videoSrc: "/videos/reel-02.mp4",
    url: "https://www.instagram.com/reel/DhIR_5Jz-WW/?cnvx=MTQ1dTF2ZzNwYzE2dw==",
    orientation: "portrait" as const,
  },
  {
    id: "DgxZEHSJC-m",
    handle: "@promotionhub.inc",
    title: "PROMOTIONAL FEATURE",
    description: "High-retention short-form video engineered for consistent weekly social media growth.",
    tags: ["DIGITAL MARKETING", "GROWTH"],
    category: "Social Media / Growth",
    videoSrc: "/videos/reel-05.mp4",
    url: "https://www.instagram.com/reel/DgxZEHSJC-m/?hvrq=YTRja25vd3czMGFu",
    orientation: "portrait" as const,
  },
  {
    id: "DPnkgJlEZop",
    handle: "@promotionhub.inc",
    title: "BRAND SHOWCASE",
    description: "Scroll-stopping visual storytelling filmed and edited for high local engagement.",
    tags: ["CONTENT CREATION", "PRODUCTION"],
    category: "Brand / Video Production",
    videoSrc: "/videos/reel-01.mp4",
    url: "https://www.instagram.com/reel/DPnkgJlEZop/?dmpr=b3MxamVveGo5MDJi",
    orientation: "portrait" as const,
  },
  {
    id: "DhDFX8UzQpG",
    handle: "@promotionhub.inc",
    title: "SHOWROOM SPOTLIGHT",
    description: "Crisp showroom framing, dynamic cuts, and brand-first pacing built to convert viewers.",
    tags: ["BRANDING", "SHORT-FORM VIDEO"],
    category: "Showroom / Production",
    videoSrc: "/videos/reel-03.mp4",
    url: "https://www.instagram.com/reel/DhDFX8UzQpG/?avpt=ZXJxbjFhb2MyYzV5",
    orientation: "portrait" as const,
  },
  {
    id: "DdgskvrxVeO",
    handle: "@promotionhub.inc",
    title: "DOCTOR HEALTH EXPLAINER",
    description: "Planned script hooks and studio-grade edits turning everyday medical expertise into patient trust.",
    tags: ["HEALTHCARE", "EXPLAINER"],
    category: "Clinic / Doctor Trust",
    videoSrc: "/videos/reel-04.mp4",
    url: "https://www.instagram.com/reel/DdgskvrxVeO/?avpt=b3VhcXQ1N2U2N2Qy",
    orientation: "portrait" as const,
  },
  {
    id: "DdgskvrxVeO",
    handle: "@promotionhub.inc",
    title: "DOCTOR HEALTH EXPLAINER",
    description: "Planned script hooks and studio-grade edits turning everyday medical expertise into patient trust.",
    tags: ["HEALTHCARE", "EXPLAINER"],
    category: "Clinic / Doctor Trust",
    videoSrc: "/videos/reel-04.mp4",
    url: "https://www.instagram.com/reel/DdgskvrxVeO/?avpt=b3VhcXQ1N2U2N2Qy",
    orientation: "portrait" as const,
    orientation: "portrait" as const,
  },
  {
    id: "DfMzmw7xt7W",
    handle: "@promotionhub.inc",
    title: "THEATRE COMMERCIAL",
    description: "Widescreen cinema-grade commercial produced for big-screen theatre projection and brand recall.",
    tags: ["THEATRE AD", "LANDSCAPE COMMERCIAL"],
    category: "Cinema / Commercial Production",
    videoSrc: "/videos/reel-08-theatre.mp4",
    url: "https://www.instagram.com/reel/DfMzmw7xt7W/?avpt=OW8zNW90ZWRtZ2wz",
    orientation: "landscape" as const,
  },
] as const;

export const growthStorySlides = [
  {
    step: "01",
    label: "YOUR BUSINESS TODAY",
    headline: "Your Business Has More Potential.",
    lines: [
      "You have great products and services.",
      "You have invested in building your business.",
      "But your store isn't getting enough attention.",
      "Your potential customers aren't discovering you.",
    ],
    image: "/images/story-01-today.jpg",
    imageAlt: "Business owner waiting at an empty store counter",
  },
  {
    step: "02",
    label: "WE STEP IN",
    headline: "That's Where Our Team Comes In.",
    lines: [
      "Our team understands your business.",
      "We identify what makes you different.",
      "We plan creative ways to showcase your brand.",
      "We bring the right people and ideas together.",
    ],
    image: "/images/story-02-step-in.jpg",
    imageAlt: "Promotion Hub creative team arriving at the store",
  },
  {
    step: "03",
    label: "WE CREATE",
    headline: "Your Business Becomes Our Content.",
    lines: [
      "Our team visits your store.",
      "We shoot your products and services.",
      "We capture engaging moments and experiences.",
      "We turn your business into compelling content.",
    ],
    image: "/images/story-03-create.jpg",
    imageAlt: "Production crew filming products with gimbal camera and studio lighting",
  },
  {
    step: "04",
    label: "WE PUBLISH",
    headline: "We Take Your Business Online.",
    lines: [
      "Our editors transform footage into videos.",
      "We create professional, engaging content.",
      "Our team manages your social media presence.",
      "Your content goes live across platforms.",
    ],
    image: "/images/story-04-publish.jpg",
    imageAlt: "Editors transforming store footage into engaging vertical reels",
  },
  {
    step: "05",
    label: "PEOPLE DISCOVER YOU",
    headline: "Your Business Starts Getting Attention.",
    lines: [
      "People discover your videos organically.",
      "They explore your products and services.",
      "They engage with and share your content.",
      "Your brand reaches more potential customers.",
    ],
    image: "/images/story-05-discover.jpg",
    imageAlt: "Local customers discovering and sharing the store reel on their phones",
  },
  {
    step: "06",
    label: "CUSTOMERS WALK IN",
    headline: "Online Attention Becomes Store Visits.",
    lines: [
      "More people recognise your business.",
      "More potential customers visit your store.",
      "They explore what you have to offer.",
      "Your daily customer walk-ins increase.",
    ],
    image: "/images/story-06-walkin.jpg",
    imageAlt: "Customers walking into the busy store to explore and buy products",
  },
  {
    step: "07",
    label: "YOUR BUSINESS GROWS",
    headline: "More Visibility. More Customers. More Sales.",
    lines: [
      "Your store becomes more active.",
      "Your products reach more customers.",
      "Your sales and business opportunities grow.",
      "That's the power of the right digital presence.",
    ],
    image: "/images/story-07-growth.jpg",
    imageAlt: "Happy business owner celebrating growth with a busy store and upward arrow",
  },
] as const;
