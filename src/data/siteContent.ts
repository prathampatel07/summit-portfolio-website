export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  topicSlug: string;
}

export interface ProductPreviewStage {
  badge: string;
  headline: string;
  subline: string;
  codeOrMetricLabel: string;
  highlights: string[];
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  accentVariant: "sky" | "lime";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONTENT = {
  brand: {
    prefix: "SUM",
    suffix: "mit",
    fullName: "Summit",
    tagline: "Build where ideas find their altitude.",
    location: "Vadodara, India",
    email: "techlabs.summit@gmail.com",
    studioBio:
      "Summit is a software studio in Vadodara, India. We combine engineering, creativity, and intelligent thinking to build digital solutions that make a difference.",
    heroScrollHint: "SCROLL TO CLIMB THE SUMMIT",
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Products", href: "#products" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ],
  servicesSection: {
    eyebrow: "SERVICES",
    heading: "WHAT WE BRING TO THE TABLE",
    description:
      "Summit is a software studio in Vadodara, India. We combine engineering, creativity, and intelligent thinking to build digital solutions that make a difference.",
    ctaLabel: "WORK WITH US",
  },
  services: [
    {
      id: "software-web",
      number: "01",
      title: "Software & Web Development",
      description:
        "Design and development of modern digital experiences, web platforms and scalable applications.",
      tags: ["Web applications", "Mobile applications", "E-commerce", "SaaS platforms"],
      topicSlug: "software-web",
    },
    {
      id: "ai-automation",
      number: "02",
      title: "AI & Intelligent Automation",
      description:
        "Integrating artificial intelligence into business processes to create smarter and more efficient digital solutions.",
      tags: ["AI integration", "AI chatbots", "Workflow automation", "AI agents"],
      topicSlug: "ai-automation",
    },
    {
      id: "custom-enterprise",
      number: "03",
      title: "Custom Software & Enterprise Solutions",
      description:
        "Building tailored software systems that simplify operations and help businesses manage their workflows.",
      tags: ["ERP solutions", "CRM systems", "API development", "Business automation"],
      topicSlug: "custom-enterprise",
    },
    {
      id: "ui-ux-design",
      number: "04",
      title: "UI/UX & Digital Experience Design",
      description:
        "Creating intuitive, visually engaging and user-focused digital experiences.",
      tags: ["UI/UX design", "Prototyping", "Responsive design", "Design systems"],
      topicSlug: "ui-ux-design",
    },
  ] satisfies ServiceItem[],
  productsSection: {
    eyebrow: "WHAT WE MAKE",
    heading: "Products",
    subheading: "Software built by Summit.",
    productLabel: "UPCOMING RELEASE",
    productTitle: "Ideas don't stop at solutions. Neither do we.",
    productDescription:
      "Driven by curiosity and built with purpose, our products reflect the ideas, engineering, and ambition that define Summit.techlabs",
    primaryCta: "JOIN EARLY ACCESS",
    secondaryCta: "ASK ABOUT OUR ROADMAP",
    stages: [
      {
        badge: "STAGE 01 · FOUNDATION",
        headline: "Designed for real workflows",
        subline: "Clear architecture, fast execution, and zero bloat from day one.",
        codeOrMetricLabel: "summit/core · v0.1",
        highlights: ["Focused scope", "Clean data model", "Reliable core"],
      },
      {
        badge: "STAGE 02 · INTELLIGENCE",
        headline: "Automation that earns trust",
        subline: "Practical AI and deterministic checks working together behind the scenes.",
        codeOrMetricLabel: "summit/engine · active",
        highlights: ["Human-in-loop", "Verified flows", "Low latency"],
      },
      {
        badge: "STAGE 03 · LAUNCH",
        headline: "First Summit release incoming",
        subline: "Early-access partners can connect with us directly ahead of launch.",
        codeOrMetricLabel: "status · on its way",
        highlights: ["Design partners", "Vadodara studio", "Direct support"],
      },
    ] satisfies ProductPreviewStage[],
  },
  teamSection: {
    eyebrow: "THE CREW",
    heading: "Three minds. One vision.\nAn evolving Summit.",
    subheading: "A close-knit team, by design. We think it, build it, ship it.",
  },
  team: [
    {
      id: "pratham-patel",
      initials: "PP",
      name: "Pratham Patel",
      role: "Full-Stack Developer & Operations Lead",
      bio: "Full-stack systems, product engineering, and studio operations.",
      photoUrl: "/assets/pratham-patel.jpg",
      accentVariant: "sky",
    },
    {
      id: "yug-bhrambhatt",
      initials: "YB",
      name: "Yug Bhrambhatt",
      role: "AI Automation Developer",
      bio: "AI agents, intelligent workflows, and automation systems.",
      photoUrl: "/assets/yug-bhrambhatt.jpg",
      accentVariant: "lime",
    },
    {
      id: "aryan-sheth",
      initials: "AS",
      name: "Aryan Sheth",
      role: "Backend Developer & Marketing Lead",
      bio: "Backend architecture, APIs, and growth engineering.",
      photoUrl: "/assets/aryan-sheth.jpg",
      accentVariant: "sky",
    },
  ] as readonly TeamMember[],
  faqSection: {
    eyebrow: "FAQ",
    heading: "Questions,\nanswered.",
    subheading:
      "What we do, how we think, and what we believe in. Anything else? Ask us directly.",
    ctaLabel: "ASK US DIRECTLY",
  },
  faqs: [
    {
      id: "what-is-summit",
      question: "What is Summit?",
      answer:
        "Summit is a software studio based in Vadodara, India, building web and mobile software, AI automation, custom enterprise systems and digital experience design.",
    },
    {
      id: "what-services",
      question: "What services do you offer?",
      answer:
        "We offer Software & Web Development, AI & Intelligent Automation, Custom Software & Enterprise Solutions (ERP, CRM, APIs), and UI/UX & Digital Experience Design.",
    },
    {
      id: "upcoming-product",
      question: "Are you building your own products too?",
      answer:
        "Yes — alongside client engineering, our first Summit product is currently on its way. Reach out if you would like early access or to collaborate as an early partner.",
    },
    {
      id: "where-based",
      question: "Where are you based?",
      answer: "We are based in Vadodara, Gujarat, India, and collaborate with teams globally.",
    },
    {
      id: "how-contact",
      question: "How do I contact Summit?",
      answer:
        "Email techlabs.summit@gmail.com or use our Contact form on this page and our team will reply directly.",
    },
  ] satisfies FaqItem[],
  footer: {
    copyright: "© 2026 Summit. All rights reserved.",
    instagramUrl: "https://www.instagram.com/summit.techlabs?knvt=MXE4MDRxZmdwMTBmMQ==",
    socials: [
      { label: "techlabs.summit@gmail.com", href: "mailto:techlabs.summit@gmail.com" },
      { label: "Send us a message", href: "#contact-panel" },
      { label: "Vadodara, India", href: "#contact" },
    ],
  },
} as const;
