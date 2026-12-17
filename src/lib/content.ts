export const site = {
  name: "SquashCode",
  legalName: "SquashCode",
  url: "https://www.squashcode.com",
  tagline: "Real estate digital marketing agency in Kolkata",
  description:
    "SquashCode is a real estate digital marketing agency in Kolkata. Meta and Google ads, property websites, AI chatbots and site visit scheduling that turn enquiries into bookings.",
  email: "contact@squashcode.com",
  phones: [
    { label: "+91 7044 242 693", href: "tel:+917044242693" },
    { label: "+91 7003 654 119", href: "tel:+917003654119" },
  ],
  addresses: [
    {
      label: "Behala",
      lines: ["21, Sisir Bagan Road", "Behala, Kolkata 700 034", "West Bengal, India"],
    },
    {
      label: "S. P. Mukherjee Road",
      lines: ["132A Shyama Prasad Mukherjee Road", "1st Floor, Kolkata 700 026", "West Bengal, India"],
    },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/squashcode/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/squashcode/", icon: "instagram" },
    { label: "Facebook", href: "https://www.facebook.com/squashcode", icon: "facebook" },
  ],
  calendly: "https://calendly.com/squashcode/growth-marketing-consultation",
  googlePartner: "https://www.google.com/partners/agency?id=6636857300",
  blog: "/blog",
  career: "/careers",
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cancellation & Refund", href: "/cancellation-refund-policy" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "calculator", label: "Calculator" },
  { id: "why", label: "Why us" },
  { id: "testimonials", label: "Testimonials" },
  { id: "clients", label: "Clients" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
  { id: "insights", label: "Insights" },
] as const;

export const hero = {
  eyebrow: "Growth marketing · Creative · Technology",
  title: ["Good Marketing Gets Attention.", "Great Marketing Drives Growth."],
  headline: "Drive more",
  morph: ["enquiries.", "site visits.", "bookings.", "sales."],
  /** small label above the headline */
  badge: "Real estate marketing agency",
  text: "SquashCode is a digital marketing agency for real estate developers, builders and channel partners. We run Meta and Google ads, build property websites and set up chatbots that turn enquiries into site visits and bookings.",
  primary: { label: "Book a free strategy call", href: site.calendly },
  secondary: { label: "See real estate work", href: "#work" },
};

export const clients = [
  { name: "Panasonic", src: "/clients/panasonic.png", w: 1046, h: 160 },
  { name: "Dabur", src: "/clients/dabur.png", w: 179, h: 160 },
  { name: "Steinbeis", src: "/clients/steinbeis.png", w: 787, h: 160 },
  { name: "Taychi Properties", src: "/clients/taychi.png", w: 798, h: 160 },
  { name: "Calcutta Management Association", src: "/clients/cma.png", w: 466, h: 160 },
  { name: "Cash Flow With Property", src: "/clients/cashflow.png", w: 533, h: 160 },
  { name: "Subham Group", src: "/clients/subham.png", w: 208, h: 62 },
  { name: "Sumeet Urban Nest", src: "/clients/sumeet-urban-nest.png", w: 240, h: 97 },
] as const;

/** Three proof cards above the intro panel (front: result, back: the client's words). */
export const proof = [
  {
    chip: "Projects Delivered",
    metric: "124+ Projects Completed",
    caption: "Delivering impactful digital solutions across industries.",
    hue: 345,
    testimonial: 0,
    highlight: ["transparent on their commitments", "always over-delivered"],
  },
  {
    chip: "Website Development",
    metric: "Websites That Perform",
    caption: "Beautiful, high-performing websites built to turn visitors into customers.",
    hue: 258,
    testimonial: 1,
    highlight: ["impressed with the result", "excellent lead generation"],
  },
  {
    chip: "Digital Growth",
    metric: "Growth That Matters",
    caption: "Smarter marketing strategies that generate quality leads and drive business growth.",
    hue: 168,
    testimonial: 2,
    highlight: ["grow our business", "too much orders"],
  },
] as const;

export const intro = {
  paragraphs: [
    "We help real estate developers and builders get qualified leads, more site visits and more bookings.",
    "Meta and Google ads, project websites, AI chatbots and site visit scheduling, all from one team.",
  ],
};

export type Service = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  hue: number;
};

export const services: Service[] = [
  {
    id: "ppc",
    index: "01",
    title: "Real Estate Meta Ads & Google Ads",
    short: "Ads",
    description:
      "Meta and Google ads that bring genuine buyer enquiries, not junk leads.",
    deliverables: ["Meta lead ads", "Google Search ads", "Pre-launch & EOI campaigns", "Retargeting"],
    hue: 38,
  },
  {
    id: "web",
    index: "02",
    title: "Real Estate Websites & Landing Pages",
    short: "Websites",
    description:
      "Fast project websites and landing pages that turn clicks into leads.",
    deliverables: ["Project landing pages", "Developer websites", "Next.js & WordPress", "Conversion tracking"],
    hue: 212,
  },
  {
    id: "email",
    index: "03",
    title: "AI Chatbots & WhatsApp Automation",
    short: "Chatbots",
    description:
      "24/7 chatbots that answer buyers, share brochures and qualify leads.",
    deliverables: ["Website chatbot", "WhatsApp automation", "Brochure & price sheet sharing", "Lead qualification"],
    hue: 262,
  },
  {
    id: "app",
    index: "04",
    title: "Site Visit Scheduling & Follow-ups",
    short: "Site visits",
    description:
      "Automated visit booking and reminders, so more leads show up on site.",
    deliverables: ["Site visit booking", "Reminders", "Calendar sync", "No-show follow-ups"],
    hue: 190,
  },
  {
    id: "seo",
    index: "05",
    title: "Real Estate SEO",
    short: "SEO",
    description:
      "Rank your projects on Google for the searches buyers make.",
    deliverables: ["Local SEO", "Project page SEO", "Google Business Profile", "Content & blogs"],
    hue: 168,
  },
  {
    id: "social",
    index: "06",
    title: "Real Estate Social Media Marketing",
    short: "Social",
    description:
      "Reels, walkthroughs and updates that build trust in your project.",
    deliverables: ["Reels & walkthroughs", "Content calendars", "Construction updates", "Community management"],
    hue: 340,
  },
  {
    id: "brand",
    index: "07",
    title: "Project Branding & Launch Creatives",
    short: "Branding",
    description:
      "Logos, brochures and ad creatives that make your project stand out.",
    deliverables: ["Project branding", "Brochures", "Ad creatives", "Hoardings & print"],
    hue: 14,
  },
  {
    id: "b2b",
    index: "08",
    title: "Real Estate CRM & Lead Management",
    short: "CRM",
    description:
      "Every lead in one CRM, tracked from enquiry to booking.",
    deliverables: ["CRM setup", "Lead routing & alerts", "Follow-up tracking", "Booking reports"],
    hue: 140,
  },
];

export const approach = {
  title: "From Ideas to Impact.",
  text: "Four stages, one connected journey. Every engagement moves through the same loop so nothing is left to chance.",
  stages: [
    {
      index: "01",
      title: "Discover",
      text: "Understand the business and its goals.",
      points: ["Stakeholder interviews", "Market and competitor review", "Audience and data audit"],
    },
    {
      index: "02",
      title: "Strategize",
      text: "Develop a customized growth strategy.",
      points: ["Channel and budget plan", "Messaging and creative direction", "KPIs and reporting model"],
    },
    {
      index: "03",
      title: "Execute",
      text: "Deliver creative and technology-driven solutions.",
      points: ["Campaigns, content and design", "Websites, apps and automation", "Launch and go-live"],
    },
    {
      index: "04",
      title: "Optimize",
      text: "Measure, analyse and improve performance.",
      points: ["Weekly performance reviews", "Experiments and iteration", "Scale what works"],
    },
  ],
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  sector: string;
  description: string;
  href: string;
  image: string;
  size: "wide" | "half";
};

/** Client wall ("Our clients" section): every brand we work with, filterable by city. */
export type Brand = { name: string; city: string; url?: string; logo?: { src: string; w: number; h: number } };
export const brandCities = ["Kolkata", "Raipur", "Jamshedpur", "Siliguri", "Guwahati", "Indore", "Bhubaneswar", "Pune", "Pan-India"] as const;
export const brands: Brand[] = [
  { name: "Auricas", city: "Kolkata", url: "https://www.auricas.in/", logo: { src: "/clients/auricas-light.png", w: 387, h: 93 } },
  { name: "Nevada by Auricas", city: "Kolkata", url: "https://www.auricas.in/nevada-landing-page/", logo: { src: "/clients/auricas-nevada-light.png", w: 172, h: 35 } },
  { name: "NS Alti-Level", city: "Siliguri", url: "https://www.nsaltilevel.com/", logo: { src: "/clients/ns-alti-level.png", w: 640, h: 251 } },
  { name: "Khushi Realcon", city: "Raipur", url: "https://khushirealcon.com/residential-projects/khushi-capella/", logo: { src: "/clients/khushi-realcon.png", w: 378, h: 113 } },
  { name: "Aakash India", city: "Jamshedpur", url: "https://aakashindia.in/", logo: { src: "/clients/aakash-india-light.png", w: 422, h: 113 } },
  { name: "Aakash Nirvana", city: "Jamshedpur", url: "https://nirvana.aakashindia.in/", logo: { src: "/clients/aakash-nirvana.png", w: 640, h: 233 } },
  { name: "Benchmark Developers", city: "Kolkata", url: "https://benchmark-developers.com/", logo: { src: "/clients/benchmark.png", w: 640, h: 149 } },
  { name: "Sumeet Urban Nest", city: "Raipur", url: "https://sumeeturbannest.com", logo: { src: "/clients/sumeet-urban-nest-light.png", w: 240, h: 97 } },
  { name: "Sumeet Infracon", city: "Raipur", url: "https://sumeetinfracon.com", logo: { src: "/clients/sumeet-infracon.webp", w: 1268, h: 1241 } },
  { name: "Aranya by Rang Homes", city: "Guwahati", url: "https://aranya-lp.tanujdh.workers.dev/", logo: { src: "/clients/aranya.png", w: 480, h: 252 } },
  { name: "Subham Group", city: "Guwahati", logo: { src: "/clients/subham-light.png", w: 208, h: 62 } },
  { name: "Taychi Properties", city: "Kolkata", logo: { src: "/clients/taychi-light.png", w: 798, h: 160 } },
  { name: "Maadhavam Realty", city: "Kolkata", url: "https://maadhavamrealty.com", logo: { src: "/clients/maadhavam.png", w: 394, h: 152 } },
  { name: "Ruchi Realty", city: "Indore", url: "https://ruchirealty.com", logo: { src: "/clients/ruchi-realty.png", w: 558, h: 240 } },
  { name: "Acrux Realcon", city: "Bhubaneswar", url: "https://acruxrealcon.in", logo: { src: "/clients/acrux-realcon.webp", w: 497, h: 504 } },
  { name: "Cash Flow With Property", city: "Kolkata", logo: { src: "/clients/cashflow-light.png", w: 533, h: 160 } },
  { name: "South Point School and South Point High School", city: "Kolkata", url: "https://southpoint.ac.in/", logo: { src: "/clients/south-point.png", w: 743, h: 621 } },
  { name: "Ami Yoga Global", city: "Kolkata", url: "https://amiyogaglobal.com/", logo: { src: "/clients/ami-yoga-global.png", w: 356, h: 176 } },
  { name: "Calcutta Management Association", city: "Kolkata", url: "https://www.cmakolkata.in/", logo: { src: "/clients/cma-light.png", w: 466, h: 160 } },
  { name: "Tagore House", city: "Kolkata", url: "https://tagorehouse.org/", logo: { src: "/clients/tagore-house.png", w: 550, h: 320 } },
  { name: "Ganges Jute", city: "Kolkata", url: "https://gangesjute.com/", logo: { src: "/clients/ganges-jute-light.png", w: 640, h: 300 } },
  { name: "Polyhive", city: "Kolkata", url: "https://polyhive.com/", logo: { src: "/clients/polyhive.png", w: 234, h: 88 } },
  { name: "Anges", city: "Kolkata", url: "https://www.angesbags.com/", logo: { src: "/clients/anges.png", w: 482, h: 320 } },
  { name: "Salient", city: "Kolkata", url: "https://salient.co.in/", logo: { src: "/clients/salient.png", w: 320, h: 320 } },
  { name: "Humming", city: "Kolkata", url: "https://humming.co.in/", logo: { src: "/clients/humming.png", w: 455, h: 225 } },
  { name: "The Space Ink", city: "Kolkata", url: "https://thespace.ink/", logo: { src: "/clients/spaceink-light.png", w: 497, h: 89 } },
  { name: "Banglalive", city: "Kolkata", url: "https://banglalive.com/", logo: { src: "https://banglalive.com/wp-content/uploads/2023/01/BL-New-Logo-Transperant-Background-2048x390-1.png", w: 2048, h: 390 } },
  { name: "Banglalive Store", city: "Kolkata", url: "https://banglalivestore.com/", logo: { src: "/clients/banglalive-store.png", w: 640, h: 157 } },
  { name: "Manufactur3D", city: "Pune", url: "https://manufactur3dmag.com/", logo: { src: "/clients/manufactur3d-light.png", w: 640, h: 85 } },
  { name: "Panasonic", city: "Pan-India", logo: { src: "/clients/panasonic-light.png", w: 1046, h: 160 } },
  { name: "Dabur", city: "Pan-India", logo: { src: "/clients/dabur-light.png", w: 179, h: 160 } },
  { name: "Steinbeis", city: "Pan-India", logo: { src: "/clients/steinbeis-light.png", w: 787, h: 160 } },
];

export const projects: Project[] = [
  {
    slug: "ruchi-realty",
    title: "Ruchi Realty",
    client: "Ruchi Realty",
    category: "Website Design & Development",
    sector: "Real estate · Indore",
    description:
      "A server-rendered Next.js website for a real estate developer, with project pages, media and an editorial blog.",
    href: "https://ruchirealty.com",
    image: "/work/ruchi-realty.jpg",
    size: "wide",
  },
  {
    slug: "sumeet-urban-nest",
    title: "Sumeet Urban Nest",
    client: "Sumeet Infracon",
    category: "Website Design & Development",
    sector: "Residential launch · Raipur",
    description: "Launch landing page for 2 & 3 BHK homes in Khamardih, built with Next.js and Tailwind CSS.",
    href: "https://sumeeturbannest.com",
    image: "/work/sumeet-urban-nest.jpg",
    size: "half",
  },
  {
    slug: "maadhavam-realty",
    title: "Maadhavam Realty",
    client: "Maadhavam Realty",
    category: "Website Design & Development",
    sector: "Property advisory · Kolkata & Howrah",
    description: "Property advisory website for Kolkata and Howrah with project listings and enquiry journeys.",
    href: "https://maadhavamrealty.com",
    image: "/work/maadhavam-realty.jpg",
    size: "half",
  },
  {
    slug: "aakash-india",
    title: "Aakash India",
    client: "Aakash India",
    category: "Website Design & Development",
    sector: "Builders & developers · Jamshedpur",
    description: "Corporate website on Next.js 16 for one of Jamshedpur's real estate developers.",
    href: "https://aakashindia.in",
    image: "/work/aakash-india.jpg",
    size: "half",
  },
  {
    slug: "sumeet-infracon",
    title: "Sumeet Infracon",
    client: "Sumeet Infracon",
    category: "Website Design & Development",
    sector: "Real estate group · Raipur",
    description: "Group website covering residential, commercial and plotted developments across Raipur.",
    href: "https://sumeetinfracon.com",
    image: "/work/sumeet-infracon.jpg",
    size: "half",
  },
  {
    slug: "acrux-realcon",
    title: "Acrux Realcon",
    client: "Acrux Realcon",
    category: "Website Design & Development",
    sector: "Real estate · Odisha",
    description: "WordPress and Elementor website for a realty brand with award-winning architecture-led projects.",
    href: "https://acruxrealcon.in",
    image: "/work/acrux-realcon.jpg",
    size: "wide",
  },
];

export const why = {
  title: "Why Real Estate Developers Choose SquashCode.",
  text: "We combine creativity, technology and strategy to help businesses move forward. From building powerful digital experiences to driving meaningful results, we approach every project with fresh ideas, transparent communication and a commitment to excellence.",
  values: [
    {
      index: "01",
      title: "Result-driven thinking",
      text: "Every campaign starts with the number it needs to move: cost per lead, site visits or bookings. Creative, media and code are judged by what they return.",
      motif: "rings",
    },
    {
      index: "02",
      title: "Creative problem-solving",
      text: "Every problem is a new and exciting challenge to learn and conquer. We find the angle others miss.",
      motif: "spark",
    },
    {
      index: "03",
      title: "Commitment to quality",
      text: "Clockwork precision on deadlines and standards that do not slip when the timeline gets tight.",
      motif: "bars",
    },
    {
      index: "04",
      title: "Technical expertise",
      text: "Marketers who build websites, chatbots and CRMs, and engineers who understand real estate sales funnels.",
      motif: "grid",
    },
    {
      index: "05",
      title: "Customized strategies",
      text: "No templates. Each plan is built around your project, micro-market, price point and launch stage.",
      motif: "path",
    },
    {
      index: "06",
      title: "Transparent communication",
      text: "Clear commitments, open reporting and no surprises. You always see your leads, site visits and spend.",
      motif: "waves",
    },
  ],
};

/**
 * Google Business Profile reviews, copied word for word from the public profile (Dec 2026).
 * Only client reviews with full text; staff/intern reviews and empty ones are left out.
 * Years are from Google's "x years ago" as of Dec 2026.
 */
export const googleReviews = {
  rating: 4.8,
  count: 50,
  url: "https://www.google.com/search?q=squashcode#lrd=0x3a027a0a495fe761:0x1f49f763dfc4bd15,1,,,,",
  items: [
    { name: "Tiyasha Naskar", year: 2022, text: "SquashCode provided a unique perspective in everything. Just when we thought their work couldn't get any better, our organization was continually impressed by the results they produced. It's the best digital marketing agency in Kolkata." },
    { name: "Sathya logan", year: 2025, text: "After trying several agencies, SquashCode’s customised paid advertisement strategy finally delivered the improvements we needed. Our online engagement increased noticeably. The initial phase took a little getting used to, but the long-term benefits have been well worth it." },
    { name: "TS Official", year: 2022, text: "SquashCode played a crucial role in our company's success. It's amazing how they paid attention to detail in every work. Among several digital marketing agencies in Kolkata, SquashCode is one of the best." },
    { name: "Blurr Skincare", year: 2022, text: "SquashCode is always to show initiative. They came up with fantastic ideas about marketing and branding our product. It's the best digital marketing agency in Kolkata." },
    { name: "Arshad Ansari", year: 2021, text: "They are very professional when it comes to there work. It was a pleasure working with squashCode. I find it the best digital marketing company in kolkata." },
    { name: "Md Nasir", year: 2022, text: "SquashCode saw all the projects through from conception to completion. I would say, it's the best digital marketing agency in Kolkata." },
    { name: "Mr. RTR", year: 2022, text: "Thank you so much to outrank my competitors with the best work done. Highly recommended." },
    { name: "Kathakali Mondal", year: 2022, text: "Outstanding agency, I have got great results on my business page. They are one of the best digital marketing agency in Kolkata." },
    { name: "Kiruthika", year: 2022, text: "Good analysis and team effort helps to deliver the best outcome in my business. Thank you so much." },
    { name: "Nithyabala S", year: 2022, text: "We have successfully done SEO services by this best digital marketing company in kolkata. To be honest, highly impressed." },
  ],
};

export const results = {
  title: "Real Estate Marketing Results You Can Measure.",
  text: "The numbers we are proud of, straight from the work we have delivered.",
  stats: [
    { value: 124, suffix: "+", label: "Projects completed" },
    { value: 14, suffix: "+", label: "Industry experts" },
    { value: 5, suffix: "+", label: "Years of experience" },
    { value: 3, suffix: "+", label: "Prestigious awards" },
  ],
  awards: [
    {
      title: "Digital Marketing Consulting Organization of the Year",
      by: "HR Sampark People",
      year: "2022",
    },
    {
      title: "World Digital Marketing Excellence Award",
      by: "World Leader Summit · awarded to founder Sagar Mondal",
      year: "2020",
    },
  ],
};

export const testimonials = [
  {
    quote:
      "Very professional and result oriented growth marketing company in Kolkata. They have been very transparent on their commitments & have always over-delivered.",
    name: "Mohit Suri",
    role: "Sales Growth Leader",
    image: "/testimonials/mohit-suri.jpg",
    chip: "Transparency",
    tint: "rose",
  },
  {
    quote:
      "I'm really impressed with the result after using their Growth Hacking strategies! I recommended them with their excellent lead generation & social media marketing skills.",
    name: "Peter Juhasz",
    role: "Director, P&A Group",
    image: "/testimonials/peter-juhasz.jpg",
    chip: "Lead generation",
    tint: "violet",
  },
  {
    quote:
      "These guys are amazing. They've helped us to grow our business and the biggest issue we appear to run over now is having too much orders - which is an ideal issue to have.",
    name: "Priyanka Trivedi",
    role: "CEO, Kidstree Ltd",
    image: "/testimonials/priyanka-trivedi.jpg",
    chip: "E-commerce growth",
    tint: "teal",
  },
] as const;

export const cta = {
  title: "Ready to Sell Your Next Project Faster?",
  text: "Book a free strategy call and get a lead, site visit and budget plan for your real estate project.",
  primary: { label: "Start a Project", href: "/contact" },
  secondary: { label: "Book a Free Strategy Call", href: site.calendly },
};
