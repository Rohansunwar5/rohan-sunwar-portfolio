// Pure data, no imports: runs under plain `node --test`. Source: d:\portoflio\resume.txt.

export type Social = { name: string; url: string; icon: "github" | "linkedin" | "x" | "email" };
export type Stat = { value: string; label: string; caption?: string };
export type Role = {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  statement: string;
  body: string;
  slot?: string; // asset slot for the row's media
};
export type Project = {
  slug: string; // media slot is always `projects/${slug}`
  title: string;
  type: string;
  year: string;
  description: string;
  featured: boolean;
  links: { label: string; href: string }[];
};
export type SkillGroup = { label: string; items: string[] };
export type Education = { school: string; degree: string; start: string; end: string };

export const DATA: {
  name: string;
  initials: string;
  url: string;
  location: string;
  timezone: "Asia/Kolkata";
  headline: [string, string];
  intro: string;
  summary: string;
  description: string;
  email: string;
  social: Social[];
  stats: Stat[];
  work: Role[];
  projects: Project[];
  skills: SkillGroup[];
  education: Education[];
} = {
  name: "Rohan Sunwar",
  initials: "RS",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",
  headline: ["Product-minded", "engineer"],
  intro:
    "2+ years shipping production platforms for enterprise and government users — now moving into product.",
  summary:
    "I've spent 2+ years shipping the systems operations depend on — integrations, payments, data pipelines and internal tools — and I'm taking that into product management.",
  description:
    "Product-minded engineer moving into product management. 2+ years shipping platforms, integrations and marketplaces for enterprise and government users.",
  email: "rohansunwar5@gmail.com",
  social: [
    { name: "GitHub", url: "https://github.com/Rohansunwar5", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rohan-sunwar-828b7b216/", icon: "linkedin" },
    { name: "X", url: "https://x.com/fg_rohnn", icon: "x" },
    { name: "Email", url: "mailto:rohansunwar5@gmail.com", icon: "email" },
  ],
  stats: [
    { value: "15+", label: "Client projects", caption: "Delivered end to end, from discovery to launch" },
    { value: "39s → 3s", label: "API response time", caption: "90% faster for Darkmap's law-enforcement users" },
    { value: "800 · 150", label: "Live users", caption: "Flipkart attendees and Intuit concurrent users, zero critical failures" },
    { value: "2nd of 500", label: "Kanad S.H.I.E.L.D. 2026", caption: "Darkmap, among cybersecurity startups" },
  ],
  work: [
    {
      company: "Arohance",
      title: "Product-Oriented Full Stack Engineer",
      location: "Bangalore, India",
      start: "Apr 2025",
      end: "Present",
      statement: "Own delivery of 15+ client projects, end to end",
      body: "Primary technical and product lead: I run discovery with clients, turn feedback into prioritised backlogs and acceptance criteria, and ship on React, Node.js, MongoDB and AWS. Led the modernisation of the IoT-powered SENET platform's session-management workflow.",
      slot: "projects/kria",
    },
    {
      company: "Workplay Studio",
      title: "Full Stack Engineering Intern",
      location: "Bangalore, India",
      start: "Sep 2024",
      end: "Apr 2025",
      statement: "Shipped live event platforms for Flipkart and Intuit",
      body: "Gamified platforms for 800 Flipkart attendees and 150 concurrent Intuit users with zero critical failures. Architected a MERN backend that moved games across client environments without re-engineering, and led a production rollback under tight SLAs.",
      slot: "art/work-workplay",
    },
    {
      company: "Darkmap",
      title: "Founding Engineer",
      location: "New Delhi, India",
      start: "Apr 2024",
      end: "Oct 2024",
      statement: "Cut API response time from 39s to 3s for law enforcement",
      body: "Cybercrime intelligence platform used by Gujarat Police. Defined the AWS infrastructure roadmap (ECS, EKS, ALB, IaC) and built a real-time data pipeline that helped solve a criminal case. Darkmap placed 2nd of 500 startups at Kanad S.H.I.E.L.D. 2026.",
      slot: "art/work-darkmap",
    },
  ],
  projects: [
    {
      slug: "tazmify",
      title: "Tazmify",
      type: "Brand–creator marketplace · CTO",
      year: "Ongoing",
      description:
        "Two-sided mobile marketplace (React Native). Shipped App Store readiness and Sign in with Apple, Instagram and YouTube analytics with BullMQ + Redis refresh, and escrow with split-settlement payouts.",
      featured: true,
      links: [{ label: "Website", href: "https://www.tazmify.com" }],
    },
    {
      slug: "kria",
      title: "KRIA Sports",
      type: "Tournament platform · Founding Engineer",
      year: "Ongoing",
      description:
        "Multi-tenant tournament management: multi-stakeholder roles, a live auction engine, Razorpay payments and a sport plugin architecture.",
      featured: true,
      links: [{ label: "Website", href: "https://www.kria.club" }],
    },
    {
      slug: "synthify",
      title: "Synthify",
      type: "Collaborative workspace SaaS",
      year: "2024",
      description:
        "Conceived, scoped and shipped solo: real-time multi-user editing with live cursors on Next.js, Supabase, Stripe and WebSockets.",
      featured: true,
      links: [
        { label: "Website", href: "https://synthify-virid.vercel.app" },
        { label: "Source", href: "https://github.com/Rohansunwar5/syn" },
      ],
    },
    {
      slug: "daadis",
      title: "Daadi's",
      type: "E-commerce",
      year: "2025",
      description:
        "Storefront for a traditional Indian food brand: catalog with category filtering, cart and checkout, and promotional banners.",
      featured: false,
      links: [{ label: "Website", href: "https://www.daadis.in" }],
    },
    {
      slug: "urbanvana",
      title: "Urbanvana",
      type: "E-commerce",
      year: "2025",
      description:
        "Store for aeroponic home grow towers, with product showcases and an educational how-it-works flow.",
      featured: false,
      links: [{ label: "Website", href: "https://www.urbanvana.com" }],
    },
    {
      slug: "kultivated-karats",
      title: "Kultivated Karats",
      type: "E-commerce",
      year: "2025",
      description:
        "Lab-grown diamond jewellery store with collection browsing, search and an editorial, fashion-led design.",
      featured: false,
      links: [],
    },
    {
      slug: "ksheerabdhi",
      title: "Ksheerabdhi",
      type: "Corporate site",
      year: "2025",
      description:
        "Landing site for an investment and wealth advisory firm, built around clear calls to action and trust.",
      featured: false,
      links: [{ label: "Website", href: "https://www.ksheerabdhi.in" }],
    },
    {
      slug: "synergy",
      title: "Synergy Chemicals",
      type: "Corporate site",
      year: "2025",
      description:
        "Website for a chemical supplier: product list, company information and contact flows.",
      featured: false,
      links: [{ label: "Website", href: "https://synergychemicals.in" }],
    },
    {
      slug: "shalicon",
      title: "Shalicon",
      type: "Studio portfolio",
      year: "2025",
      description:
        "Portfolio for an architecture and infrastructure studio, with immersive imagery and a minimal, premium layout.",
      featured: false,
      links: [{ label: "Website", href: "https://shaliconinfra.com" }],
    },
    {
      slug: "nomads-lane",
      title: "Nomads Lane",
      type: "Travel agency site",
      year: "2024",
      description:
        "Responsive site for a travel agency covering Himalayan and Arunachal Pradesh destinations and packages.",
      featured: false,
      links: [
        { label: "Website", href: "https://travel-website-uipg.vercel.app/" },
        { label: "Source", href: "https://github.com/Rohansunwar5/travel-website" },
      ],
    },
  ],
  skills: [
    {
      label: "Product",
      items: [
        "Product roadmapping",
        "Backlog prioritisation",
        "PRDs & user stories",
        "Acceptance criteria",
        "Sprint planning",
        "A/B testing",
        "Funnel & feature-adoption metrics",
        "Third-party integration ownership",
        "Competitive research",
      ],
    },
    {
      label: "Technical",
      items: [
        "JavaScript & TypeScript",
        "Python",
        "React & React Native",
        "Node.js",
        "PostgreSQL & MongoDB",
        "REST, GraphQL & webhooks",
        "BullMQ & Redis",
        "Razorpay",
        "AWS, Docker & CI/CD",
      ],
    },
    {
      label: "Collaboration",
      items: [
        "Engineering, design & sales",
        "Customer discovery",
        "Stakeholder communication",
        "Agile / Scrum",
        "B2B SaaS & marketplaces",
      ],
    },
  ],
  education: [
    {
      school: "Jain Deemed-to-be University, Bangalore",
      degree: "Master of Computer Applications (MCA)",
      start: "Nov 2024",
      end: "May 2026",
    },
    {
      school: "Jain Deemed-to-be University, Bangalore",
      degree: "Bachelor of Computer Applications (BCA)",
      start: "Aug 2021",
      end: "May 2024",
    },
  ],
};
