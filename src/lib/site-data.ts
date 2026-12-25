// Promotion Hub content. Prices and package contents come from the owner's brief.
export const contact = {
  brand: "Promotion Hub",
  tagline: "Your Neighborhood Social Media Partner",
  address: "1st Floor, VND Media Group, Anna Nagar, Palani",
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
  eyebrow: "About Us",
  headline: "Making Businesses Discoverable Through Content.",
  paragraphs: [
    "Promotion Hub is an organic social media marketing brand under VND Media Group, dedicated to helping businesses build their digital presence through creative content, strategic social media management and meaningful brand promotions.",
    "We believe every business has a story worth sharing and every brand deserves to be discovered.",
    "Our team combines creativity, content production, social media expertise and promotional strategies to help businesses showcase their products, connect with audiences and build a recognisable brand identity.",
    "From local businesses and emerging brands to established enterprises, we create content-led social media experiences that bring brands closer to their customers.",
  ],
  story: {
    eyebrow: "Our Story",
    headline: "Every Business Has a Story. We Help Tell It.",
    paragraphs: [
      "Many businesses offer excellent products and services but struggle to communicate their value to the right audience.",
      "We saw an opportunity to change that.",
      "As part of VND Media Group, Promotion Hub was established to bring professional content production and organic social media marketing closer to businesses.",
      "Through creative storytelling, consistent content, brand promotions and influencer collaborations, we help businesses transform their social media presence into a valuable business asset. Our journey is driven by one purpose: helping businesses get noticed through the power of content.",
    ],
  },
  philosophy: {
    eyebrow: "Our Philosophy",
    headline: "Content Is More Than Just Posting.",
    points: [
      "We believe social media is about building relationships, creating conversations and making brands memorable.",
      "Our focus is on authentic storytelling, valuable content and consistent communication.",
      "We prioritise organic visibility and genuine audience engagement over artificial reach.",
      "Every brand has a different story. Our responsibility is to communicate it creatively.",
    ],
  },
  vision:
    "To become a trusted social media marketing partner for businesses by transforming how brands communicate, connect and grow through organic content.",
  mission: [
    "To empower businesses through creative content production, consistent social media management, organic growth strategies and meaningful brand promotions.",
    "We aim to make professional social media marketing accessible to businesses of every scale.",
  ],
  group: {
    eyebrow: "Part of VND Media Group",
    tagline: "One Group. Multiple Capabilities. A Shared Vision.",
    paragraphs: [
      "Promotion Hub operates as the social media marketing division of VND Media Group.",
      "VND Media Group is a diversified business organisation operating across Media, Marketing, Technology and Healthcare.",
      "Within this ecosystem, Promotion Hub specialises in creative content, organic social media marketing, brand promotions and influencer collaborations.",
      "Together, we work towards building innovative brands, delivering impactful solutions and creating opportunities for business growth.",
    ],
  },
} as const;

export const servicesList = [
  {
    title: "Content Production",
    items: [
      "Promotional Reels",
      "Business Introduction Videos",
      "Product Showcase Videos",
      "Brand Storytelling",
      "Customer Experience Videos",
      "Creative Video Production",
    ],
  },
  {
    title: "Social Media Management",
    items: [
      "Instagram Management",
      "Facebook Management",
      "YouTube Management",
      "Content Calendar Planning",
      "Content Publishing",
      "Community Engagement",
      "Profile Optimisation",
    ],
  },
  {
    title: "Creative Design",
    items: [
      "Social Media Posters",
      "Promotional Creatives",
      "Product Graphics",
      "Festival & Seasonal Designs",
      "Brand Communication",
      "Campaign Visuals",
    ],
  },
  {
    title: "Brand Promotions",
    items: [
      "Local Business Promotions",
      "Product Promotions",
      "Collaborative Promotions",
      "Business Introduction Campaigns",
      "Brand Awareness Campaigns",
      "Promotional Video Campaigns",
    ],
  },
  {
    title: "Influencer Marketing",
    items: [
      "Influencer Identification",
      "Creator Collaborations",
      "Local Influencer Campaigns",
      "Product Reviews",
      "Brand Collaborations",
      "Campaign Coordination",
    ],
  },
  {
    title: "Organic Social Media Growth",
    items: [
      "Organic Content Strategy",
      "Audience Development",
      "Engagement Improvement",
      "Trend-Based Content",
      "Platform-Specific Strategies",
      "Community Building",
      "Performance Analysis",
    ],
  },
  {
    title: "Personal & Business Branding",
    items: [
      "Founder Branding",
      "Professional Branding",
      "Business Owner Videos",
      "Expert Positioning",
      "Personal Brand Content",
      "Authority Building",
    ],
  },
] as const;

export const whyPromotionHub = [
  "Content-first marketing approach.",
  "Dedicated creative and production team.",
  "Professional video production.",
  "Consistent social media management.",
  "Organic audience development.",
  "Influencer and creator collaborations.",
  "Local business promotion expertise.",
  "Platform-specific content strategies.",
  "Business-focused storytelling.",
] as const;

export const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const homeHighlights = [
  {
    eyebrow: "About Us",
    title: "Built for Local Brands",
    description:
      "From VND Media Group in Anna Nagar, Palani: one dedicated team handling strategy, shoots, edits and publishing.",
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
    title: "5 Growth Packages",
    description:
      "Five structured monthly packages delivering 8 to 24 videos per month. Request a custom quote for your business.",
    to: "/packages",
    cta: "Compare Packages",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Understand",
    subtitle: "Discovery & Objectives",
    description: "We understand your business, products, services, audience and objectives.",
  },
  {
    step: "02",
    title: "Plan",
    subtitle: "Content Strategy",
    description: "We develop a content strategy based on your business identity and audience interests.",
  },
  {
    step: "03",
    title: "Create",
    subtitle: "Videos, Designs & Campaigns",
    description: "Our creative team produces engaging videos, designs and promotional content.",
  },
  {
    step: "04",
    title: "Publish",
    subtitle: "Consistent Presence",
    description: "We maintain a consistent social media presence across relevant platforms.",
  },
  {
    step: "05",
    title: "Connect",
    subtitle: "Community & Creators",
    description:
      "We build audience connections through organic content, community engagement and influencer collaborations.",
  },
  {
    step: "06",
    title: "Grow",
    subtitle: "Insights & Improvement",
    description:
      "We analyse content performance and audience response to continuously improve your social media presence.",
  },
] as const;

export const packageFaqs = [
  {
    q: "How many shoot days are included per month?",
    a: "We batch-shoot your monthly videos efficiently on agreed shoot days at your business location, so your daily operations are never disrupted.",
  },
  {
    q: "Can we shoot videos in Tamil, English or both?",
    a: "Yes. Our scriptwriters and editors create content in Tamil, English or Tanglish, complete with on-screen captions matched to your local audience.",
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
    metric: "16 Reels / Month",
  },
  {
    quote:
      "Their team handles the Tamil scripts, comes to our clinic for one batch shoot, and manages everything from editing to WhatsApp enquiry hooks. Zero headache for our doctors.",
    author: "Dr. Meenakshi Sundaram",
    role: "Founder · Dental & Skin Care Clinic, Palani",
    metric: "Batch-Shot Monthly",
  },
  {
    quote:
      "Clean editing, consistent festival campaigns, and clear monthly reports. It feels like having an in-house media team without hiring four separate people.",
    author: "Senthil Kumar",
    role: "Director · Silk & Textile Store, Palani",
    metric: "Full Account Handling",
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
      "We visit your showroom, clinic, or office on agreed shoot days and capture a full month of reels efficiently. No dancing or awkward trends required.",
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
      "Strategy, script writing, filming, editing, account handling, scheduled publishing, and monthly reports, all handled by VND Media Group in Palani.",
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
    title: "STUDIO '07 SIGNATURE LOUNGE",
    description:
      "Playful haircut pricing skit inviting viewers to Studio '07 Signature Lounge on Red Cross Road, Palani for hair, skin & bridal care.",
    tags: ["UNISEX SALON", "PALANI"],
    category: "Salon & Bridal Studio",
    videoSrc: "/videos/reel-07.mp4",
    url: "https://www.instagram.com/reel/DIToDL6yC4r/?bqrl=M2Rjemx5dWhxcjA0",
    orientation: "portrait" as const,
  },
  {
    id: "DhIR_5Jz-WW",
    handle: "@promotionhub.inc",
    title: "BALAMURUGA BAJAJ · PALANI",
    description:
      "Announcing the Mega Pulsar Mela at Balamuruga Bajaj Showroom, Palani with up to ₹5,000 cash offer on the new Pulsar 150.",
    tags: ["AUTOMOBILE", "SHOWROOM OFFER"],
    category: "Two-Wheeler Showroom",
    videoSrc: "/videos/reel-02.mp4",
    url: "https://www.instagram.com/reel/DhIR_5Jz-WW/?cnvx=MTQ1dTF2ZzNwYzE2dw==",
    orientation: "portrait" as const,
  },
  {
    id: "DgxZEHSJC-m",
    handle: "@promotionhub.inc",
    title: "DINDIGUL AR BIRIYANI",
    description:
      "Grand opening highlights of Dindigul AR Biriyani Family Restaurant, celebrating 25 years of authentic taste and legacy.",
    tags: ["RESTAURANT", "GRAND OPENING"],
    category: "Food & Hospitality",
    videoSrc: "/videos/reel-05.mp4",
    url: "https://www.instagram.com/reel/DgxZEHSJC-m/?hvrq=YTRja25vd3czMGFu",
    orientation: "portrait" as const,
  },
  {
    id: "DhDFX8UzQpG",
    handle: "@promotionhub.inc",
    title: "GT HYUNDAI SHOWROOM",
    description:
      "Presenting GT Hyundai's festive Year-End offers on family cars including the Hyundai Grand i10 Nios.",
    tags: ["CAR SHOWROOM", "FESTIVE OFFER"],
    category: "Automobile Dealership",
    videoSrc: "/videos/reel-03.mp4",
    url: "https://www.instagram.com/reel/DhDFX8UzQpG/?avpt=ZXJxbjFhb2MyYzV5",
    orientation: "portrait" as const,
  },
  {
    id: "DdgskvrxVeO",
    handle: "@promotionhub.inc",
    title: "DR. SAM · PHYSIO CLINIC",
    description:
      "Doctor explainer sharing 10 daily habits to avoid neck and lower back pain from long phone use and sitting.",
    tags: ["HEALTHCARE", "DOCTOR EXPLAINER"],
    category: "Physiotherapy & Rehab",
    videoSrc: "/videos/reel-04.mp4",
    url: "https://www.instagram.com/reel/DdgskvrxVeO/?avpt=b3VhcXQ1N2U2N2Qy",
    orientation: "portrait" as const,
  },
  {
    id: "DPnkgJlEZop",
    handle: "@promotionhub.inc",
    title: "STUDIO '07 BRIDAL & HAIR",
    description:
      "Walk-in customer story highlighting how Instagram reels bring bridal and hair styling enquiries directly to the Palani studio.",
    tags: ["BRIDAL STUDIO", "CLIENT STORY"],
    category: "Beauty & Bridal",
    videoSrc: "/videos/reel-01.mp4",
    url: "https://www.instagram.com/reel/DPnkgJlEZop/?dmpr=b3MxamVveGo5MDJi",
    orientation: "portrait" as const,
  },
  {
    id: "DfMzmw7xt7W",
    handle: "@promotionhub.inc",
    title: "STUDIO '07 · PALANI",
    description:
      "Widescreen cinema ad showcasing Studio '07 Signature Lounge's luxury grooming, hair styling, and bridal studio in Palani.",
    tags: ["CINEMA AD", "LANDSCAPE"],
    category: "Cinema Screen Ad",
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
