import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Rohan Sunwar",
  initials: "RS",
  url: "https://dillion.io",
  location: "Bangalore, Karnataka",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Full Stack Engineer. I love building scalable products and helping clients turn ideas into shipped software.",
  summary:
    "I am a Full Stack Engineer who has delivered 15+ client projects across startups and mid-size companies, owning architecture, sprint planning, and deployment with React, Node.js, MongoDB, and AWS. I built Kria, a multi-tenant sports management platform, engineered gamified event platforms for enterprise clients like Flipkart and Intuit, and served as a founding engineer on a confidential government project where I cut API response times by 90% and shipped a real-time intelligence pipeline used by law enforcement.",
  avatarUrl: "/profile-pic.jpg",
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Python",
    "Java",
    "MongoDB",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Tailwind CSS",
    "GraphQL",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "rohansunwar5@gmail.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Rohansunwar5",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rohan-sunwar-828b7b216/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/fg_rohnn",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Arohance",
      href: "https://www.kria.club",
      badges: [],
      location: "Bangalore, India",
      title: "Full Stack Engineer",
      logoUrl: "/",
      start: "Apr 2025",
      end: "Jan 2026",
      description:
        "Directed end-to-end delivery of 15+ client projects for startups and mid-size companies, owning architecture decisions, sprint planning, and full-stack deployment (React, Node.js, MongoDB, AWS), averaging 2–3 concurrent projects at any given time. Served as the primary technical point of contact for clients, translating business requirements into scalable system designs and managing delivery timelines from kick-off through production release. Concurrently built Kria (www.kria.club), a multi-tenant sports management platform supporting tournaments, auctions, payments, live scoreboards, and end-to-end event operations, designed as an all-in-one scalable product platform.",
    },
    {
      company: "Workplay Studio",
      href: "",
      badges: [],
      location: "Bangalore, India",
      title: "Full Stack Engineering Intern",
      logoUrl: "https://media.licdn.com/dms/image/v2/C4E0BAQE7oR4g67V9zw/company-logo_200_200/company-logo_200_200/0/1630638997540?e=1742428800&v=beta&t=5tzulNCWkRCG9YOhYy6sFMlGkrkvcDCZ3q63Ks0sM_k",
      start: "Sep 2024",
      end: "Apr 2025",
      description:
        "Engineered gamified event platforms for enterprise clients Flipkart and Intuit, serving 800 attendees and 150 concurrent office users respectively, delivering real-time interactive experiences with zero critical failures. Architected a scalable MERN stack backend supporting cross-environment game transferability, enabling Flipkart and Intuit to integrate the game ecosystem into their events without custom re-engineering. Collaborated within a team of 4 engineers, contributing to code reviews and sprint ceremonies; managed a high-pressure production rollback that fully restored service with minimal downtime.",
    },
    {
      company: "Confidential Gov. Project",
      badges: [],
      href: "",
      location: "New Delhi, India",
      title: "Founding Engineer",
      logoUrl: "/",
      start: "Apr 2024",
      end: "Oct 2024",
      description:
        "Reduced API response time by 90% (39s → 3s) through query optimization, caching strategies, and a comprehensive backend redesign, directly improving responsiveness for law enforcement users, including Gujarat Police. Architected and deployed a cloud-native AWS infrastructure using ECS, EKS, ALB, and IAC tooling to orchestrate rotating services and detect same-machine IP requests via fingerprinting at scale. Developed a real-time intelligence data pipeline using Node.js and Puppeteer, actively used by government officials — the system directly contributed to solving a criminal case. Designed a microservices architecture with advanced scalability protocols to handle high-concurrency government workloads, ensuring reliability and security across sensitive production environments.",
    },
    {
      company: "Breathing Ai",
      href: "https://nvidia.com/",
      badges: [],
      location: "New York, USA",
      title: "Software Engineer Intern",
      logoUrl: "https://media.licdn.com/dms/image/v2/D4D0BAQHhj9UUWLrJ-w/company-logo_200_200/company-logo_200_200/0/1728505420632/breathingai_logo?e=1742428800&v=beta&t=h3RHfwYDxrYWxGzfmlyAEK4IrDmKAvwKOVdGySknUQ0",
      start: "May 2023",
      end: "July 2020",
      description:
        "Conducted comprehensive backend architecture diagnostic, strategically identifying and eliminating critical performance bottlenecks to optimize system efficiency and responsiveness. Developed sophisticated multi-layered caching infrastructure, strategically reducing database load and implementing intelligent data retrieval mechanisms that dramatically accelerated system performance",
    },
    {
      company: "Jain IT",
      href: "https://splunk.com",
      badges: [],
      location: "Bangalore, Karnataka",
      title: "Software Engineer Intern",
      logoUrl: "https://media.licdn.com/dms/image/v2/C560BAQFl1P_Atk4SqA/company-logo_200_200/company-logo_200_200/0/1630665075814/jaindeemedtobeuniversity_logo?e=1742428800&v=beta&t=KajahVmBC7dxT-PgtisOpMwd2HCmLq5XywFi50s4k1E",
      start: "January 2022",
      end: "April 2022",
      description:
        "Designed and implemented a robust password encryption and browser cookie storage system in Node.js. Leveraged the Admin API to develop the Analytics part",
    },
  ],
  education: [
    
   
    {
      school: "Jain Deemed-to-be University",
      href: "https://uwaterloo.ca",
      degree: "Masters of Computer Application (MCA)",
      logoUrl: "https://media.licdn.com/dms/image/v2/C560BAQFl1P_Atk4SqA/company-logo_200_200/company-logo_200_200/0/1630665075814/jaindeemedtobeuniversity_logo?e=1742428800&v=beta&t=KajahVmBC7dxT-PgtisOpMwd2HCmLq5XywFi50s4k1E",
      start: "2024",
      end: "2026",
    },

    {
      school: "Jain Deemed-to-be University",
      href: "https://buildspace.so",
      degree: "Bachelor's of Computer Application (BCA)",
      logoUrl: "https://media.licdn.com/dms/image/v2/C560BAQFl1P_Atk4SqA/company-logo_200_200/company-logo_200_200/0/1630665075814/jaindeemedtobeuniversity_logo?e=1742428800&v=beta&t=KajahVmBC7dxT-PgtisOpMwd2HCmLq5XywFi50s4k1E",
      start: "2021",
      end: "2024",
    },
    {
      school: "DAV",
      href: "https://wlu.ca",
      degree: "High School (Science)",
      logoUrl: "http://www.davsiliguri.com/images/header_logo.png",
      start: "2019",
      end: "2020",
    },
    
  ],
  projects: [
    {
      title: "Synthify",
      href: "https://synthify-virid.vercel.app",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "Launched a production-grade SaaS productivity platform featuring real-time collaborative workspaces with live cursor tracking and multi-user live editing. Inspired by Notion and enhanced with instant synchronization and dynamic teamwork capabilities, Synthify redefines productivity and team collaboration.",
      technologies: [
        "Next.js 13",
        "React",
        "Typescript",
        "Drizzle ORM",
        "Supabase",
        "WebSockets",
        "TailwindCSS",
        "Stripe",
      ],
      links: [
        {
          type: "Website",
          href: "https://synthify-virid.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Rohansunwar5/syn",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Synthify.png",
      video:
        "",
    },
    {
      title: "Daadi's",
      href: "https://www.daadis.in",
      dates: "2025",
      active: true,
      description:
        "Built a full e-commerce storefront for a traditional Indian food brand, selling ghee, sweets, snacks, and spice blends. Features a product catalog with category filtering, cart and checkout flow, and promotional banners, wrapped in a warm, conversion-focused design.",
      technologies: [
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.daadis.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/daadis.png",
      video: "",
    },
    {
      title: "Urbanvana",
      href: "https://www.urbanvana.com",
      dates: "2025",
      active: true,
      description:
        "Developed an e-commerce platform for aeroponic home grow towers, letting customers buy indoor growing systems for year-round fresh produce. Includes product showcases, an educational 'how it works' flow, and a clean, nature-forward storefront.",
      technologies: [
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.urbanvana.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/urbanvana.png",
      video: "",
    },
    {
      title: "Kultivated Karats",
      href: "",
      dates: "2025",
      active: true,
      description:
        "Designed and built an e-commerce experience for a lab-grown diamond jewellery brand, emphasizing sustainability and timeless design. Features an elegant product catalog, collection browsing, search, and an editorial, fashion-led aesthetic.",
      technologies: [
        "React",
        "Next.js",
        "Node.js",
        "MongoDB",
        "TailwindCSS",
      ],
      links: [],
      image: "/projects/kultivated-karats.png",
      video: "",
    },
    {
      title: "Ksheerabdhi",
      href: "https://www.ksheerabdhi.in",
      dates: "2025",
      active: true,
      description:
        "Built a corporate landing site for an investment and wealth advisory firm, positioning their smart-investment services. The site connects individuals and businesses with trusted networks, with clear calls to action, service highlights, and a polished, trust-building design.",
      technologies: [
        "React",
        "Next.js",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.ksheerabdhi.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/ksherbidi.png",
      video: "",
    },
    {
      title: "Synergy Chemicals",
      href: "https://synergychemicals.in",
      dates: "2025",
      active: true,
      description:
        "Developed a corporate website for a chemical supplier, presenting them as a trusted partner in the chemical industry. Includes a product list, company information, and contact flows, with a bold, science-driven visual identity.",
      technologies: [
        "React",
        "Next.js",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://synergychemicals.in",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/synergy.png",
      video: "",
    },
    {
      title: "Shalicon",
      href: "https://shaliconinfra.com",
      dates: "2025",
      active: true,
      description:
        "Built a portfolio site for an architecture and infrastructure studio under the tagline 'Curating Infinite Spaces'. Showcases their projects with immersive imagery, refined typography, and a minimal, premium layout that lets the work speak.",
      technologies: [
        "React",
        "Next.js",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://shaliconinfra.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/shalicon.png",
      video: "",
    },
    {
      title: "Nomads Lane",
      href: "http://travel-website-uipg.vercel.app",
      dates: "Nov 2024 - Dec 2024",
      active: true,
      description:
        "Developed a sleek, responsive website for a travel agency showcasing Himalayan and Arunachal Pradesh destinations, services, and travel packages. Features curated local guides, custom itineraries, vibrant imagery, and an engaging experience that turns trips into lasting memories.",
      technologies: [
        "Next.js",
        "Typescript",
        "TailwindCSS",
        "Shadcn UI",
        "Aceternity UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://travel-website-uipg.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Rohansunwar5/travel-website",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/nomads-lane.png",
      video: "",
    },
  ],
  hackathons: [
   
  ],
} as const;
