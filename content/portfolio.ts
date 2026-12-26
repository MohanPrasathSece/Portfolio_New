export type ProjectMedia = { src: string; alt: string };
export type Project = {
  slug: string;
  title: string;
  year?: string;
  role: string;
  stack: string[];
  summary: string;
  contributions: string[];
  color: string;
  ink: string;
  illustration: "orb" | "terrain" | "type";
  status: "placeholder" | "draft" | "ready";
  previewCopy: { firstLine: string; emphasis: string };
  url?: string;
  repositoryUrl?: string;
  repositories?: { label: string; url: string }[];
  thumbnail?: ProjectMedia;
  desktop?: ProjectMedia;
  mobile?: ProjectMedia;
  tablet?: ProjectMedia;
  comparison?: ProjectMedia;
  sections: { title: string; body: string; media?: ProjectMedia; desktopMedia?: ProjectMedia; mobileMedia?: ProjectMedia }[];
};

// Personal digital marketing portfolio copy for Mohan Prasath S. Project
// records keep their original slugs and media so existing routes and animations stay intact.
export const portfolio = {
  name: "Mohan Prasath",
  shortName: "Mohan",
  title: "SEO, Branding & Conversion Design",
  headline: { firstLine: "I help brands", secondLine: "get found and", emphasis: "grow online." },
  biography: "I’m Mohan Prasath - specializing in SEO, branding, and designing high-converting websites and landing pages for businesses worldwide.",
  availability: "Open to digital marketing roles and growth-focused projects.",
  email: "mohanprasath563@gmail.com",
  socials: [
    { label: "Instagram", url: "https://www.instagram.com/zyradigitals.co/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/zyra-digitals/" },
  ],
  founder: {
    name: "Mohan Prasath S",
    role: "Founder, Zyra Digitals · Sep 2025 - Present",
    location: "Coimbatore, India",
    photo: "/about-me.webp",
    stats: [
      { value: "40+", label: "Digital projects delivered" },
      { value: "Up to 5×", label: "Growth in client enquiries" },
    ],
    paragraphs: [
      "I’ve worked with clients across the world building websites and SEO strategies, and now I’m moving into digital marketing primarily.",
      "Focused on practical work across business websites, landing pages, WordPress sites, and full-stack platforms that bring real visitors, build trust, and turn clicks into enquiries.",
    ],
  },
  services: [
    { title: "Websites & Landing Pages", description: "Designing clean, fast, conversion-focused websites and landing pages structured with clear messaging and strong CTAs that turn visitors into qualified enquiries." },
    { title: "SEO", description: "On-page, off-page, and technical SEO built on keyword research, Google indexing, and Search Console insights to boost organic visibility and search traffic." },
    { title: "Branding", description: "Logo design, colour systems, and cohesive visual identities that build trust and make businesses instantly recognizable across every customer touchpoint." },
  ],
  approach: "Clear strategy. Measurable tracking. Growth that compounds.",
  skills: [
    { category: "Digital Marketing", items: ["SEO", "On-Page SEO", "Off-Page SEO", "Technical SEO", "Keyword Research", "Website Optimization", "Branding", "Social Media Management"] },
    { category: "Analytics & Tracking", items: ["Google Analytics 4", "Google Tag Manager", "Google Search Console", "Meta Pixel", "UTM Tracking", "Conversion Tracking"] },
    { category: "Tools", items: ["Canva", "WordPress", "Figma", "Meta Business Suite", "Postman", "GitHub"] },
    { category: "Technical Knowledge", items: ["HTML", "CSS", "React.js", "Node.js", "MySQL", "MongoDB"] },
  ],
  dialogue: {
    welcome: "Hey there! I’m Mohan - SEO, branding & converting landing pages.",
    returning: "Hey, you’re back! Ready for another look?",
    intro: "Specializing in SEO, branding, and high-converting websites & landing pages.",
    work: "A few projects I’ve worked on.",
    contact: "That’s me! Hiring or need help with SEO, branding, or a website? I’m just one message away.",
    error: "Something’s missing. My accessories, too!",
  },
};

export const projects: Project[] = [
  {
    slug: "placement-app", title: "Endodontic Clinic", role: "SEO, branding & web strategy",
    stack: ["SEO", "Keyword Research", "Branding", "WordPress", "Conversion Funnel"],
    color: "#173344", ink: "#f8f9f2", illustration: "orb", status: "draft",
    previewCopy: { firstLine: "Trust built", emphasis: "to convert." },
    url: "https://www.precisionrct.co.uk/",
    thumbnail: { src: "/projects/Endodontic Clinic/home page/endodontic - home page - 1.png", alt: "Endodontic Clinic home page preview" },
    desktop: { src: "/projects/Endodontic Clinic/project page/endodontic - project - 1 - desktop.png", alt: "Endodontic Clinic – project page desktop" },
    mobile: { src: "/projects/Endodontic Clinic/home page/1.png", alt: "Endodontic Clinic – mobile view" },
    tablet: { src: "/projects/Endodontic Clinic/project page/project - 2 desktop.png", alt: "Endodontic Clinic – second desktop view" },
    summary: "A calm, search-friendly website for a London dental clinic - structured around patient trust, clear treatment discovery, and a smooth booking funnel.",
    contributions: [
      "Structured treatment pages and search-friendly messaging for a London dental clinic.",
      "Built a reassuring brand presentation with a clear path from discovery to appointment booking.",
    ],
    sections: [
      { title: "Trust from the first click", body: "Search-friendly treatment pages paired with reassuring brand presentation to build patient confidence immediately.",
        mobileMedia: { src: "/projects/Endodontic Clinic/project page/1.png", alt: "Endodontic Clinic – first mobile view" } },
      { title: "Simple and reassuring", body: "Clear information hierarchy and responsive layouts designed to guide visitors smoothly toward booking on desktop and mobile.",
        desktopMedia: { src: "/projects/Endodontic Clinic/project page/project - 2 desktop.png", alt: "Endodontic Clinic – second desktop view" },
        mobileMedia: { src: "/projects/Endodontic Clinic/project page/2.png", alt: "Endodontic Clinic – second mobile view" } },
      { title: "Every detail considered", body: "Each page is structured for clarity, organic discoverability, and friction-free navigation through the booking funnel.",
        desktopMedia: { src: "/projects/Endodontic Clinic/project page/project - 3rd img - desktop.png", alt: "Endodontic Clinic – third desktop view" },
        mobileMedia: { src: "/projects/Endodontic Clinic/project page/3.png", alt: "Endodontic Clinic – third mobile view" } },
    ],
  },
  {
    slug: "real-time-chat", title: "Happy Dental Agency", year: "2026", role: "SEO, website, branding & social media posters",
    stack: ["SEO", "Keyword Research", "Branding", "Social Media Posters", "GA4", "Website Optimization"],
    color: "#bca8eb", ink: "#121212", illustration: "terrain", status: "ready",
    previewCopy: { firstLine: "5× more", emphasis: "enquiries." },
    url: "https://www.happydentalagency.co.uk/",
    thumbnail: { src: "/projects/Happy Dental Agency/hero-devices.jpg", alt: "Happy Dental Agency website preview across desktop, tablet, and mobile" },
    desktop: { src: "/projects/Happy Dental Agency/hero-devices.jpg", alt: "Happy Dental Agency - responsive website preview across devices" },
    mobile: { src: "/projects/Happy Dental Agency/qualified-nurses-mobile.jpg", alt: "Happy Dental Agency - mobile view of Qualified Dental Nurses page" },
    tablet: { src: "/projects/Happy Dental Agency/seo-performance.jpg", alt: "Happy Dental Agency - Google Search Console performance showing 20.1k impressions and 210 clicks" },
    summary: "A healthcare staffing platform connecting dental practices with qualified nurses across London - I handled local London SEO to help them rank higher, along with branding, website optimization, and social media posters to drive 5× growth in client enquiries.",
    contributions: [
      "Executed London-focused SEO and keyword research to help Happy Dental Agency rank higher in local search.",
      "Achieved 5× growth in client enquiries through SEO, keyword research, branding, and website optimization.",
      "Grew organic search visibility to 20.1k impressions and 210 clicks (31.6 average position) in Google Search Console.",
      "Handled branding, responsive website pages, and social media posters to build trust and engagement.",
      "Implemented GA4 tracking to analyze website traffic, user behaviour, and enquiry conversions.",
    ],
    sections: [
      { title: "Trust & conversion built in", body: "Built a cohesive brand identity and responsive website connecting London dental practices with qualified and trainee dental nurses - making booking and registration straightforward on both desktop and mobile.",
        desktopMedia: { src: "/projects/Happy Dental Agency/hero-devices.jpg", alt: "Happy Dental Agency - multi-device hero preview" },
        mobileMedia: { src: "/projects/Happy Dental Agency/qualified-nurses-mobile.jpg", alt: "Happy Dental Agency - mobile Qualified Dental Nurses page" } },
      { title: "SEO visibility in Google Search Console", body: "Focused on London dental staffing SEO to help the agency rank higher on Google - targeting local keywords with on-page optimization and Search Console monitoring, reaching 20.1k total impressions, 210 clicks, 1% average CTR, and a 31.6 average position alongside 5× growth in client enquiries.",
        media: { src: "/projects/Happy Dental Agency/seo-performance.jpg", alt: "Google Search Console performance chart for Happy Dental Agency showing 210 clicks, 20.1k impressions, 1% CTR, and 31.6 average position" } },
      { title: "Qualified Dental Nurses experience", body: "Designed clear, reassuring pages for dental nurses supported by branded social media posters and GA4 conversion tracking to measure traffic and enquiry growth.",
        desktopMedia: { src: "/projects/Happy Dental Agency/qualified-nurses-desktop.jpg", alt: "Happy Dental Agency - desktop Qualified Dental Nurses page" },
        mobileMedia: { src: "/projects/Happy Dental Agency/qualified-nurses-mobile.jpg", alt: "Happy Dental Agency - mobile Qualified Dental Nurses page" } },
      { title: "Dental Practices & vetting trust", body: "Highlighted GDC-registered professionals, enhanced DBS checks, qualification verification, and indemnity to give London dental practices immediate confidence before booking.",
        desktopMedia: { src: "/projects/Happy Dental Agency/dental-practices-desktop.jpg", alt: "Happy Dental Agency - desktop Dental Practices section" },
        mobileMedia: { src: "/projects/Happy Dental Agency/dental-practices-mobile.jpg", alt: "Happy Dental Agency - mobile Dental Practices section" } },
    ],
  },
  {
    slug: "portfolio", title: "Orchid Dental", year: "2026", role: "Logo, branding, SEO & Google Search Console",
    stack: ["Logo Design", "Branding", "Local SEO", "Google Search Console", "Website Design"],
    color: "#fae767", ink: "#121212", illustration: "type", status: "ready",
    previewCopy: { firstLine: "Local SEO", emphasis: "that ranks." },
    url: "https://www.orchiddental.co.uk/",
    thumbnail: { src: "/projects/Orchid Dental/hero-devices.jpg", alt: "Orchid Dental website preview across desktop, tablet, and mobile" },
    desktop: { src: "/projects/Orchid Dental/hero-devices.jpg", alt: "Orchid Dental - responsive website preview across devices" },
    mobile: { src: "/projects/Orchid Dental/mission-mobile.jpg", alt: "Orchid Dental - mobile view of Our Mission section" },
    tablet: { src: "/projects/Orchid Dental/seo-performance.png", alt: "Orchid Dental - Google Search Console performance showing 219 clicks and 6.89k impressions" },
    summary: "A modern family dental clinic in Willesden, London - combining custom logo design, branding, local SEO, and Google Search Console tracking to drive consistent organic visibility.",
    contributions: [
      "Designed the Orchid Dental logo and cohesive brand identity across desktop and mobile.",
      "Implemented local SEO targeting Willesden, Dollis Hill, Brondesbury, Queens Park, and Cricklewood.",
      "Tracked performance in Google Search Console, reaching 6.89k impressions, 219 clicks, 3.2% CTR, and 12.1 average position over 3 months.",
      "Structured treatment, mission, and team pages for clear patient discovery and enquiries.",
    ],
    sections: [
      { title: "Logo, branding & local positioning", body: "Created the Orchid Dental logo and clean visual identity tailored for a modern family practice in Willesden, London - welcoming patients from Dollis Hill, Brondesbury, Queens Park, and Cricklewood.",
        desktopMedia: { src: "/projects/Orchid Dental/mission-desktop.jpg", alt: "Orchid Dental - desktop Our Mission section" },
        mobileMedia: { src: "/projects/Orchid Dental/mission-mobile.jpg", alt: "Orchid Dental - mobile Our Mission section" } },
      { title: "Google Search Console results", body: "Tracked organic search growth over 3 months (Sep-Dec 2026) in Google Search Console - achieving 219 total clicks, 6.89k total impressions, 3.2% average CTR, and a 12.1 average position.",
        media: { src: "/projects/Orchid Dental/seo-performance.png", alt: "Google Search Console performance chart for orchiddental.co.uk showing 219 clicks, 6.89k impressions, 3.2% CTR, and 12.1 average position" } },
      { title: "Treatment pages built for search", body: "Organized key treatments into dedicated, scannable cards and pages designed for both local search visibility and straightforward patient enquiries.",
        desktopMedia: { src: "/projects/Orchid Dental/treatments-desktop.jpg", alt: "Orchid Dental - desktop Our Treatments page" },
        mobileMedia: { src: "/projects/Orchid Dental/treatments-mobile.jpg", alt: "Orchid Dental - mobile Hygiene Treatments card" } },
      { title: "Team & trust signals", body: "Highlighted the clinical team and practice credentials to build patient confidence before booking.",
        desktopMedia: { src: "/projects/Orchid Dental/team-desktop.jpg", alt: "Orchid Dental - desktop Meet Our Team page" },
        mobileMedia: { src: "/projects/Orchid Dental/team-mobile.jpg", alt: "Orchid Dental - mobile Meet Our Team page" } },
    ],
  },
];

// Stable scene IDs preserve choreography while project URLs reflect the real work.
export const scenes = projects.slice(0, 3).map((project, index) => ({
  id: `project-${["one", "two", "three"][index]}`,
  projectSlug: project.slug,
  side: index === 1 ? "right" : "left",
  demo: (["compare", "scratch", "variants"] as const)[index],
  dialogue: [
    ["First up, a dental clinic in London.", "Search-friendly structure with clear treatments and easy booking.", "From first click to final scroll, trust drives conversion."],
    ["Next, Happy Dental Agency.", "Helped them rank higher in London with SEO and a fresh brand - bringing 5× more enquiries.", "Scratch to reveal the preview, then explore the results."],
    ["And here’s Orchid Dental in London.", "Logo, branding, local SEO & Search Console - 6.89k impressions in 3 months.", "Switch the views to explore the site and SEO performance."],
  ][index],
}));

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return index < 0 ? undefined : projects[(index + 1) % projects.length];
}
