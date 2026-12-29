/**
 * Copy for the inner pages (about, service detail, work detail, careers, blog, legal).
 * Facts come from squashcode.com; wording is new.
 */
import { site } from "./content";

/* ---------------- about ---------------- */

export const about = {
  eyebrow: "About SquashCode",
  title: "Think Big. Think Different.",
  text: "A Kolkata growth marketing agency, founded in 2017, helping real estate developers and growing businesses turn attention into enquiries, site visits and sales.",
  /**
   * Files named stock-* are licensed stock, so their alt text and captions must not call the people SquashCode staff.
   * Sources: team-laptops unsplash photo-1681164315051-add1906a9b07, tower-site unsplash photo-1632398535774-b95738ddff68,
   * strategy-meeting pexels 7580644, client-conversation pexels 4308102.
   */
  images: {
    hero: { src: "/about/stock-team-laptops.webp", alt: "Young professionals working on laptops around a shared office table" },
    story: { src: "/about/story-office.webp", alt: "A SquashCode strategist reviewing a real estate campaign dashboard" },
    founder: { src: "/about/founder-sagar.webp", alt: "Sagar Mondal, founder and CEO of SquashCode" },
    life: [
      { src: "/about/stock-strategy-meeting.webp", alt: "Three colleagues talking through printed plans in a bright office", caption: "Strategy", text: "Every campaign starts with the project, the buyer and the numbers." },
      { src: "/about/stock-tower-site.webp", alt: "A residential tower under construction in India", caption: "On site", text: "We learn the project before we market it." },
      { src: "/about/stock-client-conversation.webp", alt: "A man and a woman in conversation over a laptop and notebook", caption: "Client conversations", text: "Straight talk, clear notes, no jargon." },
    ],
  },
  stats: [
    { value: "2017", label: "Founded in Kolkata" },
    { value: "124+", label: "Projects completed" },
    { value: "500+", label: "Real estate campaigns run in 2025" },
    { value: "14+", label: "Industry experts" },
  ],
  story: [
    "SquashCode started in 2017 with a simple belief: marketing and technology should not live in separate rooms. The people who plan a campaign should also understand the website, the funnel and the data behind it.",
    "So we built one team that does all three. Today most of our work is with real estate developers, where every lead has to become a site visit and every site visit a booking. We also work with growing brands across India, the UK and South-East Asia.",
  ],
  founder: {
    name: "Sagar Mondal",
    role: "Founder & CEO",
    quote: "Entrepreneurship is 10% idea, 90% persistence, and 0% luck.",
    bio: [
      "Sagar launched his first venture at 15. A few twists, pivots and lessons later, he founded SquashCode to help businesses grow in the digital space, and later co-founded Growthens.",
      "He consults for companies across India, the UK and South-East Asia, speaks at institutions such as IIM Calcutta, and mentors young founders as a Mentor of Change with Atal Innovation Mission, NITI Aayog.",
    ],
    linkedin: "https://www.linkedin.com/in/thedigitalksguy/",
    honours: [
      { year: "2024", title: "30 Under 30", by: "Business Outreach" },
      { year: "2022", title: "India's Top 10 Most Inspiring Young Entrepreneurs", by: "Fames Insider" },
      { year: "2022", title: "Mentor of Change", by: "Atal Innovation Mission, NITI Aayog" },
      { year: "2020", title: "World Digital Marketing Excellence Award", by: "World Leader Summit" },
    ],
  },
  method: {
    title: "The Flying Ship Methodology.",
    text: "Our five-stage system for real estate growth, where every rupee spent is accountable.",
    steps: [
      { title: "Audience intelligence", text: "Find who actually converts, not just who clicks." },
      { title: "Funnel architecture", text: "Every stage moves buyers toward a booking, not vanity metrics." },
      { title: "Creative & messaging", text: "Insights decide what we say and how we say it." },
      { title: "Automation", text: "Leads are answered in minutes, not days, around the clock." },
      { title: "Tracking & optimisation", text: "We track cost per qualified lead, site visit rate and bookings." },
    ],
    outcomes: [
      { value: "30–50%", label: "lower cost per lead for developers using the system" },
      { value: "Up to 70%", label: "fewer unqualified enquiries" },
    ],
  },
  pillars: [
    { title: "Result-driven work", text: "Every piece of work is judged by conversion, not by how busy it looks." },
    { title: "Innovation-oriented", text: "We test new channels, formats and tools before they become the norm." },
    { title: "Problem solvers", text: "Every problem is a new and exciting challenge to learn and conquer." },
    { title: "Timely delivery", text: "Clockwork precision on timelines, so launches land when they should." },
  ],
};

/* ---------------- service detail ---------------- */

export type ServiceDetail = {
  intro: string;
  outcomes: string[];
  includes: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  seo: {
    intro: "Search is where intent lives. We build SEO programs that earn rankings for the queries your buyers actually type, and we report on them in plain numbers every month.",
    outcomes: ["More qualified organic traffic", "Visibility for local property searches", "A site search engines can crawl and trust"],
    includes: [
      { title: "Technical audit", text: "Crawlability, indexation, Core Web Vitals, schema and site architecture, fixed in priority order." },
      { title: "Keyword & content strategy", text: "Topic clusters mapped to the buying journey, with briefs your team or ours can write from." },
      { title: "On-page optimisation", text: "Titles, headings, internal links and page copy tuned for both people and crawlers." },
      { title: "Authority building", text: "Digital PR, local citations and relevant links that build domain trust safely." },
      { title: "Local SEO", text: "Google Business Profile, reviews and location pages for businesses that sell nearby." },
      { title: "Transparent reporting", text: "Monthly reports on rankings, traffic, leads and what we are doing next." },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Technical fixes can move the needle within weeks; competitive rankings usually take three to six months of consistent work." },
      { q: "Do you guarantee first-page rankings?", a: "No honest agency can. We commit to the work, the process and transparent reporting, and we show progress every month." },
      { q: "Will you write the content?", a: "Yes. We can write, edit or brief your in-house team, whichever suits you." },
    ],
  },
  ppc: {
    intro: "Reach buyers searching for homes in your neighbourhood and introduce new projects on Facebook and Instagram. We track which ads lead to qualified enquiries and site visits.",
    outcomes: ["Lower cost per qualified lead", "Clear return on ad spend", "Campaigns that scale without waste"],
    includes: [
      { title: "Google Ads", text: "Search, Performance Max, Display and YouTube campaigns structured around intent." },
      { title: "Meta Ads", text: "Facebook and Instagram campaigns with creative testing and lookalike audiences." },
      { title: "Landing pages", text: "Fast, focused pages designed and built in-house to lift conversion rate." },
      { title: "Conversion tracking", text: "GA4, tags, pixels and offline conversion imports so every rupee is accounted for." },
      { title: "Creative testing", text: "Structured A/B tests on headlines, visuals and offers." },
      { title: "Weekly optimisation", text: "Bids, budgets, search terms and audiences reviewed every week." },
    ],
    faqs: [
      { q: "What budget do I need?", a: "It depends on your market and goals. We recommend a test budget first, then scale what proves profitable." },
      { q: "Do you charge a percentage of ad spend?", a: "We offer flat-fee and spend-based models; we will recommend the one that fits your stage." },
      { q: "Who owns the ad accounts?", a: "You do. We work inside accounts registered to your business." },
    ],
  },
  social: {
    intro: "Our designers and strategists turn feeds into communities. We plan, create and manage social content that builds the brand and sells the product.",
    outcomes: ["A consistent, recognisable brand voice", "Engaged communities, not just followers", "Social that drives enquiries and sales"],
    includes: [
      { title: "Strategy & calendar", text: "Content pillars, posting rhythm and a monthly calendar approved in advance." },
      { title: "Creative design", text: "Static posts, carousels, reels and stories designed in-house." },
      { title: "Community management", text: "Comments, DMs and social listening handled with your brand voice." },
      { title: "Paid social", text: "Boosts and campaigns that put your best content in front of the right people." },
      { title: "Influencer partnerships", text: "Relevant creators sourced, briefed and measured." },
      { title: "Monthly insights", text: "Reach, engagement and conversions with clear next steps." },
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, LinkedIn and YouTube most often; we choose based on where your audience is." },
      { q: "Do you shoot photos and videos?", a: "We produce design-led creative in-house and coordinate shoots when a project needs them." },
    ],
  },
  email: {
    intro: "Buyers enquire at midnight and on Sundays. Our AI chatbots answer them on your website and WhatsApp straight away, share brochures and price sheets, qualify the lead and hand hot enquiries to your sales team.",
    outcomes: ["Every enquiry answered within seconds", "More leads qualified before sales calls", "Fewer leads lost after office hours"],
    includes: [
      { title: "Website chatbot", text: "A chatbot trained on your projects, pricing, amenities and FAQs." },
      { title: "WhatsApp automation", text: "Instant replies, brochure sharing and follow-up messages on WhatsApp." },
      { title: "Lead qualification", text: "Questions on budget, configuration and timeline so sales knows who to call first." },
      { title: "Site visit booking", text: "Buyers can pick a visit slot inside the chat." },
      { title: "CRM integration", text: "Every conversation and lead lands in your CRM automatically." },
      { title: "Human handover", text: "Hot enquiries are passed to a salesperson with the full chat history." },
    ],
    faqs: [
      { q: "Will the chatbot give wrong prices?", a: "We use your approved price sheets and route questions that need confirmation to your sales team." },
      { q: "Does it work with Meta lead ads?", a: "Yes. New leads from Meta and Google can get an instant WhatsApp message and follow-ups." },
    ],
  },

  web: {
    intro: "Your website is your best salesperson. We design and engineer conversion-ready sites that load fast, rank well and tell your story clearly.",
    outcomes: ["Faster pages and better Core Web Vitals", "More enquiries from the same traffic", "A site your team can update easily"],
    includes: [
      { title: "UX & UI design", text: "Wireframes, prototypes and polished interfaces built around your buyer's journey." },
      { title: "Next.js & React", text: "Modern, server-rendered sites for performance and SEO." },
      { title: "WordPress & Elementor", text: "Easy-to-edit sites for teams that want full content control." },
      { title: "Landing pages", text: "Campaign pages built to convert paid and organic traffic." },
      { title: "SEO-ready build", text: "Clean markup, schema, sitemaps and analytics from day one." },
      { title: "Care & hosting", text: "Updates, backups, monitoring and improvements after launch." },
    ],
    faqs: [
      { q: "How long does a website take?", a: "A landing page takes one to two weeks; a full marketing site usually takes four to eight weeks." },
      { q: "Can I edit the site myself?", a: "Yes. We set up a CMS and train your team before handover." },
      { q: "Do you redesign existing sites?", a: "Often. We audit what works first so you keep your rankings and lose the friction." },
    ],
  },
  app: {
    intro: "A lead only matters when the buyer visits the project. We set up site visit booking, reminders and follow-ups so more of your enquiries turn up on site and fewer go cold.",
    outcomes: ["More site visits from the same leads", "Fewer no-shows", "A sales calendar your team can rely on"],
    includes: [
      { title: "Visit booking", text: "Buyers book a site visit slot from your website, ads, chatbot or WhatsApp." },
      { title: "Calendar sync", text: "Visits land in your sales team's calendar with the buyer's details." },
      { title: "Reminders", text: "WhatsApp and SMS reminders before every visit." },
      { title: "No-show follow-ups", text: "Missed visits are followed up and rescheduled automatically." },
      { title: "Post-visit nurture", text: "Thank-you messages, offers and documents after the visit." },
      { title: "Visit reporting", text: "Site visits by project, source and campaign, tracked week by week." },
    ],
    faqs: [
      { q: "Can it work with our existing CRM?", a: "Usually, yes. We connect booking and reminders to the CRM your team already uses." },
      { q: "Do you handle the calls too?", a: "We set up the systems and scripts; your sales team or tele-callers take the calls." },
    ],
  },

  brand: {
    intro: "A brand is the sum of every touchpoint. We create identity systems and campaign creative that make each one feel unmistakably yours.",
    outcomes: ["A distinctive, consistent identity", "Creative that performs in campaigns", "Guidelines your whole team can use"],
    includes: [
      { title: "Brand strategy", text: "Positioning, personality and messaging that set you apart." },
      { title: "Logo & identity", text: "Logo, colour, typography and visual language." },
      { title: "Brand guidelines", text: "A practical guide to keep every asset on-brand." },
      { title: "Campaign creative", text: "Key visuals and ad creative for launches and promotions." },
      { title: "Social creatives", text: "Templates and post designs ready for your channels." },
      { title: "Print & packaging", text: "Brochures, hoardings, packaging and stationery." },
    ],
    faqs: [
      { q: "Can you refresh rather than rebrand?", a: "Yes. Often a focused refresh keeps the equity you have built while fixing what is not working." },
      { q: "What files do we receive?", a: "All source files and exports for print, web and social, plus the guidelines document." },
    ],
  },
  b2b: {
    intro: "Leads go cold when they sit in spreadsheets. We set up a real estate CRM where every lead from Meta, Google and your website arrives instantly, gets assigned to sales and is tracked to the booking.",
    outcomes: ["No lead left without a follow-up", "Faster response times", "Clear cost per site visit and per booking"],
    includes: [
      { title: "CRM setup", text: "A CRM configured for your projects, sales stages and team." },
      { title: "Lead integration", text: "Meta lead ads, Google Ads and website forms connected automatically." },
      { title: "Lead routing & alerts", text: "Leads assigned to the right salesperson with instant alerts." },
      { title: "Follow-up tracking", text: "Calls, WhatsApp messages and next steps logged for every lead." },
      { title: "Lead quality feedback", text: "Sales feedback sent back to the ad platforms to improve targeting." },
      { title: "Booking reports", text: "Leads, site visits and bookings tracked by source and campaign." },
    ],
    faqs: [
      { q: "Which CRM do you use?", a: "We work with the CRM you have or recommend one that fits your team size and budget." },
      { q: "How soon can it be live?", a: "A standard setup with ad integrations usually takes one to two weeks." },
    ],
  },

};

/* ---------------- work detail ---------------- */

export const workDetails: Record<string, { brief: string; scope: string[]; stack: string[] }> = {
  "ruchi-realty": {
    brief: "Ruchi Realty needed a fast, credible home for its projects in Indore: something buyers could browse easily and the team could keep fresh with news and articles.",
    scope: ["Information architecture", "UI design", "Project pages", "Media gallery", "Editorial blog", "Technical SEO"],
    stack: ["Next.js", "Server rendering", "Tailwind CSS"],
  },
  "sumeet-urban-nest": {
    brief: "A residential launch in Khamardih, Raipur needed one focused page that would turn ad traffic into site-visit enquiries for 2 & 3 BHK homes.",
    scope: ["Launch landing page", "Lead capture", "Floor plans & amenities", "Conversion tracking"],
    stack: ["Next.js", "Tailwind CSS"],
  },
  "maadhavam-realty": {
    brief: "A property advisory brand for Kolkata and Howrah wanted listings and enquiry journeys that make it simple to shortlist and speak to an advisor.",
    scope: ["UX design", "Project listings", "Enquiry journeys", "Local SEO"],
    stack: ["Next.js", "Tailwind CSS"],
  },
  "aakash-india": {
    brief: "One of Jamshedpur's real estate developers needed a modern corporate website to present its legacy, projects and credibility.",
    scope: ["Corporate website", "Project showcase", "Brand storytelling", "Performance optimisation"],
    stack: ["Next.js 16", "React"],
  },
  "sumeet-infracon": {
    brief: "The Sumeet group website brings residential, commercial and plotted developments across Raipur together under one clear brand.",
    scope: ["Group website", "Portfolio structure", "Project pages", "Lead forms"],
    stack: ["Next.js", "Tailwind CSS"],
  },
  "acrux-realcon": {
    brief: "Acrux Realcon, a realty brand in Odisha with architecture-led projects, needed a site its own team could edit without developer help.",
    scope: ["Website design", "Elementor build", "Project pages", "SEO setup"],
    stack: ["WordPress", "Elementor"],
  },
};

/* ---------------- careers ---------------- */

export const careers = {
  title: "Creating Tomorrow. Your Odyssey Starts Now.",
  text: "Join a team of marketers, designers and engineers working on brands across four countries. We value curiosity, craft and ownership.",
  perks: [
    { title: "Work-life harmony", text: "A hybrid model: flexible remote work plus in-office team sessions." },
    { title: "Continuous growth", text: "Training, workshops and resources to sharpen your skills." },
    { title: "Overseas projects", text: "Work with clients across four countries." },
    { title: "Diverse client portfolio", text: "Real estate, e-commerce, B2B and more. No two weeks are the same." },
    { title: "Creativity unleashed", text: "Room to pitch ideas and the freedom to try them." },
    { title: "Diversity & inclusion", text: "Everyone is welcome here, and every voice is heard." },
  ],
  roles: [
    {
      slug: "ui-ux-designer",
      title: "UI/UX Designer",
      department: "Design",
      location: "Onsite · Kolkata",
      level: "Entry level",
      text: "Design websites, landing pages and app interfaces with our marketing and engineering teams. A strong Figma portfolio matters more than years of experience.",
    },
  ],
  process: [
    { title: "Calling round", text: "A short call with HR to get to know you." },
    { title: "Assessment round", text: "A practical task related to the role." },
    { title: "Final round", text: "A personal interview with department heads or future teammates." },
  ],
};

export const applyHref = (role: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Application: ${role}`)}`;

/* ---------------- blog ---------------- */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  category: string;
  readTime: string;
  hue: number;
  /** illustrated cover scene (see BlogCover) */
  cover: "email" | "social" | "landing" | "feedback" | "analytics";
  /** "## " heading, "- " bullet, anything else is a paragraph */
  body: string[];
};

export const author = { name: about.founder.name, role: about.founder.role };

export const posts: Post[] = [
  {
    slug: "email-marketing-guide-for-real-estate-developers",
    cover: "email",
    title: "The Email Marketing Guide for Real Estate Developers",
    excerpt: "How developers can use email to stay in touch with buyers, brokers and investors, and sell more apartments.",
    date: "2021-08-07",
    category: "Email Marketing",
    readTime: "7 min read",
    hue: 280,
    body: [
      "Property is a long, considered purchase. Buyers research for months, compare projects and talk to family before they book a site visit. Email is how a developer stays present through all of it, without paying for every touchpoint.",
      "## What email marketing means in real estate",
      "Email keeps prospects, existing customers, channel partners and brokers informed about launches, construction updates and offers. Unlike social media, the list is yours: no algorithm decides who sees your message.",
      "## Five reasons developers should invest in email",
      "- It delivers one of the highest returns of any marketing channel.",
      "- It creates urgency: a 24-hour booking offer or a price revision lands directly in the inbox.",
      "- Every open and click is measurable, so you know which projects attract interest.",
      "- You own the list and the relationship.",
      "- Well-designed emails send steady, qualified traffic back to your website.",
      "## How to get started",
      "First, choose an email platform. ActiveCampaign, HubSpot, Mailchimp, Klaviyo, ConvertKit and Campaign Monitor are all solid choices; pick one that connects to your CRM.",
      "Next, build the list with permission: site-visit forms, project landing pages, brochure downloads and property portals all collect contacts.",
      "Then segment. Group contacts by budget, location, buyer or broker, and configuration (2 BHK, 3 BHK). A buyer looking for a 3 BHK in one micro-market should never receive a generic blast.",
      "## Five ways to lift open rates",
      "- Avoid spam triggers and authenticate your domain.",
      "- Clean the list regularly and remove inactive contacts.",
      "- Send when your audience is active, and test send times.",
      "- Write short, specific subject lines with a little personality.",
      "- Ask a question to invite replies and conversation.",
      "## Automate the journey",
      "Automation sends the right message at the right time. Start with a welcome sequence for new enquiries, follow with project updates and testimonials, and trigger a site-visit invite when someone clicks on pricing. Track opens, clicks and unsubscribes, and refine the flow every month.",
      "## Key takeaway",
      "Email will not replace your site visits or your sales team, but it keeps your project top of mind until the buyer is ready. Done well, it is the quietest, most profitable salesperson a developer can have.",
    ],
  },
  {
    slug: "conversion-rate-optimization-hacks",
    cover: "landing",
    title: "10 Practical Hacks to Improve Your Conversion Rate",
    excerpt: "What conversion rate optimisation is, why it matters, and ten changes that turn more visitors into customers.",
    date: "2021-07-29",
    category: "Conversion Optimisation",
    readTime: "6 min read",
    hue: 340,
    body: [
      "Driving traffic is expensive. Converting more of the traffic you already have is the fastest way to grow without raising your budget. That is what conversion rate optimisation (CRO) is about.",
      "## What is CRO?",
      "Your conversion rate is the share of visitors who take the action you want: a purchase, an enquiry, a sign-up. CRO is the ongoing practice of finding what stops people from acting and removing it.",
      "## Why CRO helps your business",
      "- You understand your customers and what they need to decide.",
      "- Revenue grows from the same traffic.",
      "- Every rupee of ad spend works harder.",
      "- Better engagement often supports better search rankings.",
      "- You make decisions with data, not guesswork.",
      "## Ten hacks that work",
      "- Publish content around trends and questions your audience is already asking.",
      "- Use visuals, video and infographics to explain faster than text can.",
      "- Go live: webinars, Q&As and AMAs build trust quickly.",
      "- Write clear calls to action and place the main one above the fold.",
      "- Show reviews and testimonials close to the point of decision.",
      "- A/B test headlines, offers and layouts. Let results, not opinions, decide.",
      "- Map your funnel (awareness, interest, desire, action) and fix the leakiest step first.",
      "- Sharpen product headlines and descriptions around benefits.",
      "- Create honest urgency with limited-time or limited-stock offers.",
      "- Reduce bounce rate with faster pages and clearer first screens.",
      "## Conclusion",
      "Small improvements compound. A page that converts at 3% instead of 2% gives you 50% more leads from the same traffic. Start with one test this week and keep going.",
    ],
  },
  {
    slug: "social-media-marketing-for-gyms",
    cover: "social",
    title: "8 Social Media Strategies to Grow Your Gym Business",
    excerpt: "How gyms and fitness studios can use social media to build community, fill classes and stay profitable through tough seasons.",
    date: "2021-07-31",
    category: "Social Media",
    readTime: "6 min read",
    hue: 168,
    body: [
      "When doors close, as they did during the lockdowns in Kolkata, the gyms that survive are the ones with a community online. Social media is how you build it, and it pays off when the doors are open, too.",
      "Social media is not a one-person side task. Many gyms need either a dedicated professional or a competent agency to do it consistently.",
      "## 1. Listen before you post",
      "Monitor what people say about your brand and your competitors. Social listening surfaces complaints and questions before they grow.",
      "## 2. Define your audience",
      "Beginners, athletes, seniors and busy professionals need different messages. Build your content calendar around the people you want to attract.",
      "## 3. Post content that earns engagement",
      "Before-and-after transformations, member stories and trainer tips consistently outperform generic motivational quotes.",
      "## 4. Keep a bank of content ideas",
      "- Member reviews and achievements",
      "- Workout ideas and healthy recipes",
      "- Trainer spotlights and behind-the-scenes",
      "- Challenges, giveaways and live sessions",
      "- User-generated content, free trials and referral rewards",
      "## 5. Share genuinely useful information",
      "Helpful advice on form, recovery and nutrition builds trust, and trust sells memberships.",
      "## 6. Offer online classes",
      "Zumba, dance and yoga classes online keep members engaged and reach new people. Promote them with lookalike and custom audiences on Facebook and Instagram.",
      "## 7. Partner with local influencers",
      "Fitness creators in your city already have the audience you want. Choose partners whose values match yours.",
      "## 8. Lead with video",
      "Short-form video is the format fitness audiences engage with most. Reels of workouts, transformations and trainer tips build reach quickly.",
      "## Wrap-up",
      "A gym's community is its most valuable asset. Invest in it online and it will carry your business through every season.",
    ],
  },
  {
    slug: "customer-feedback-software-to-improve-conversion",
    cover: "feedback",
    title: "Customer Feedback Tools That Help Your Website Convert",
    excerpt: "Five types of feedback software that reveal why visitors leave, and how to use them to lift conversion.",
    date: "2021-07-26",
    category: "Conversion Optimisation",
    readTime: "5 min read",
    hue: 258,
    body: [
      "A website that does not convert is an expensive brochure. Analytics tell you what visitors do; feedback tools tell you why. Together they show you exactly where to improve.",
      "## What feedback software answers",
      "- Who your visitors are and where they arrive",
      "- Where they leave and what they did before leaving",
      "- What they expected to find but did not",
      "- Which products or features they want next",
      "- Which bugs and errors are getting in the way",
      "## 1. On-site surveys (voice of customer)",
      "Short surveys on key pages capture intent and objections in the moment. Feedbackify and Verint ForeSee are two established options.",
      "## 2. Feedback forums and communities",
      "Let customers suggest and vote on ideas. UserVoice and UseEcho help you prioritise based on demand.",
      "## 3. Visual feedback tools",
      "Users and testers annotate screenshots directly on the page. Usersnap and Marker.io make bug reports far more useful.",
      "## 4. Review platforms",
      "Public reviews build trust and surface patterns. Trustpilot and KiyOh are widely used.",
      "## 5. Market survey tools",
      "For deeper research, SurveyMonkey and Alchemer help you run structured surveys with your audience.",
      "## Conclusion",
      "Pick one tool, ask one focused question, and act on what you learn. The businesses that listen best are the ones that convert best.",
    ],
  },
  {
    slug: "tools-to-reduce-bounce-rate",
    cover: "analytics",
    title: "8 Tools to Reduce Bounce Rate on a New Website",
    excerpt: "Analytics, heatmap, funnel and form tools that show why visitors leave a new website and how to keep them.",
    date: "2021-07-25",
    category: "Analytics",
    readTime: "5 min read",
    hue: 320,
    body: [
      "Launching a website takes time and money. If visitors leave as soon as they arrive, that investment is wasted, and a high bounce rate can hold back your search performance too.",
      "## What is bounce rate?",
      "Bounce rate is the share of visits that end with little or no interaction. Some bounces are fine (a visitor found a phone number and called), but a high rate on key pages usually signals a mismatch between promise and page.",
      "## Quantitative vs qualitative tools",
      "Quantitative tools measure behaviour at scale. Qualitative tools, such as surveys and interviews, explain motivation. This guide covers the quantitative side.",
      "## 1. General analytics",
      "- Google Analytics: traffic sources, conversions, landing pages and custom dashboards, free.",
      "- Spring Metrics: a simple real-time view of conversions and their sources.",
      "## 2. Heatmaps and recordings",
      "- Mouseflow: session recordings and friction scores that flag frustrating pages.",
      "- Hotjar: heatmaps and recordings that pair well with Google Analytics.",
      "## 3. Funnel tools",
      "- HubSpot: lead tracking across the whole journey, from first visit to deal.",
      "- GetResponse: landing pages, email and funnels in one place.",
      "## 4. Form analytics",
      "- MonsterInsights: form conversion tracking inside WordPress.",
      "- Formisimo: field-level drop-off and completion time, so you know which question costs you leads.",
      "## Wrap-up",
      "Start with analytics to find the pages that leak, use heatmaps to see why, and fix the biggest problem first. If you would like a second pair of eyes, we are happy to run a technical audit of your site.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* ---------------- legal ---------------- */

export type LegalDoc = { title: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

export const legal = {
  "privacy-policy": {
    title: "Privacy Policy",
    updated: "29 November 2026",
    intro: `This policy explains how ${site.name} collects, uses and protects personal information when you visit ${site.url.replace("https://", "")} or work with us.`,
    sections: [
      { h: "Information we collect", p: ["Information you give us, such as your name, email address, phone number, company and message when you fill in a form, book a call or email us.", "Technical information collected automatically, such as IP address, browser type, pages visited and referring site, through cookies and analytics tools."] },
      { h: "How we use it", p: ["To respond to enquiries, provide and improve our services, send information you have asked for, and understand how our website is used.", "We do not sell your personal information."] },
      { h: "Cookies and analytics", p: ["We use cookies and similar technologies for essential site functions, analytics and, where applicable, advertising measurement. You can control cookies through your browser settings."] },
      { h: "Sharing", p: ["We share information only with trusted service providers who help us operate (for example hosting, email, CRM and scheduling tools), when required by law, or with your consent."] },
      { h: "Data retention and security", p: ["We keep personal information only as long as needed for the purposes above and use reasonable technical and organisational measures to protect it."] },
      { h: "Your rights", p: [`You may ask to access, correct or delete your personal information, or withdraw consent to marketing, by emailing ${site.email}.`] },
      { h: "Changes", p: ["We may update this policy from time to time. The latest version will always be on this page."] },
      { h: "Contact", p: [`Questions about privacy can be sent to ${site.email}.`] },
    ],
  },
  "terms-and-conditions": {
    title: "Terms & Conditions",
    updated: "29 November 2026",
    intro: `These terms govern your use of the ${site.name} website and, unless a separate agreement says otherwise, the services we provide.`,
    sections: [
      { h: "Use of the website", p: ["You may use this website for lawful purposes only. You must not attempt to disrupt it, gain unauthorised access, or copy its content for commercial use without permission."] },
      { h: "Services", p: ["The scope, timelines, deliverables and fees for each engagement are set out in a proposal or agreement. Where that agreement conflicts with these terms, the agreement applies."] },
      { h: "Client responsibilities", p: ["Clients agree to provide accurate information, timely feedback and access to the accounts, assets and approvals needed to deliver the work."] },
      { h: "Payments", p: ["Invoices are payable within the period stated on them. We may pause work on overdue accounts."] },
      { h: "Intellectual property", p: ["On full payment, ownership of final deliverables created specifically for a client passes to that client. We retain rights to our pre-existing tools, methods and know-how and may show completed work in our portfolio unless agreed otherwise."] },
      { h: "Results", p: ["Marketing outcomes depend on many factors outside our control. We commit to professional, transparent work but do not guarantee specific rankings, traffic or sales figures."] },
      { h: "Limitation of liability", p: ["To the extent permitted by law, our total liability for any claim is limited to the fees paid for the service concerned in the three months before the claim."] },
      { h: "Governing law", p: ["These terms are governed by the laws of India, and the courts of Kolkata, West Bengal have jurisdiction."] },
      { h: "Contact", p: [`Questions about these terms can be sent to ${site.email}.`] },
    ],
  },
  "cancellation-refund-policy": {
    title: "Cancellation & Refund Policy",
    updated: "29 November 2026",
    intro: "We want every engagement to be a good fit. This policy explains how cancellations and refunds work.",
    sections: [
      { h: "Cancelling a project", p: ["You may cancel a project by written notice to us. Work completed up to the cancellation date, and any third-party costs already committed, remain payable."] },
      { h: "Retainers and monthly services", p: ["Monthly services can be cancelled with 30 days' written notice unless your agreement states a different period. Fees for the current billing cycle are non-refundable."] },
      { h: "Advance payments", p: ["Advance payments secure team time and are adjusted against delivered work. If we cancel a project for reasons on our side, unused advance amounts will be refunded."] },
      { h: "Ad spend and third-party fees", p: ["Advertising budgets paid to platforms such as Google or Meta, software licences, domains and hosting are governed by those providers' terms and are not refundable by us."] },
      { h: "How refunds are paid", p: ["Approved refunds are processed to the original payment method within 7–14 working days."] },
      { h: "Contact", p: [`To request a cancellation or refund, email ${site.email} with your project details.`] },
    ],
  },
} satisfies Record<string, LegalDoc>;
