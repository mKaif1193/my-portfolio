import { CalendarDays, LayoutDashboard, Sparkles } from "lucide-react";

export const DATA = {
  name: "Muhammad Kaif",
  initials: "MK",
  url: "https://mkaif.vercel.app/",
  location: "Islamabad, Pakistan",
  locationLink: "https://www.google.com/maps/place/islamabad",
  description:
    "Full Stack & AI Engineer from Islamabad. I build web apps from the ground up, frontend and backend, for clients and my own projects.",
  summary:
    "I build full stack web apps, mostly on Next.js and Node.js with Express and PostgreSQL behind them. I also make small AI tools in Python. I'm after remote full stack or AI engineering work, and since I'm on UTC+5, I can overlap with Europe and US East mornings.",
  avatarUrl: "/mKaif5.png",
  role: "Full Stack and AI Engineer",
  resumeUrl:
    "https://drive.google.com/file/d/1Myu-XVCfjY909vk3o69Wiz2IwGow_ouf/view?usp=sharing",

  // Page A: hiring page (/)
  home: {
    seo: {
      title: "Muhammad Kaif, Full Stack and AI Engineer",
      description:
        "Full stack engineer in Next.js, Node.js and PostgreSQL, with Python for AI. Open to remote roles. UTC+5.",
    },
    nav: [
      { href: "#work", label: "Work" },
      { href: "#experience", label: "Experience" },
      { href: "#stack", label: "Stack" },
      { href: "#contact", label: "Contact" },
    ],
    badge: "Open to remote full stack and AI roles",
    headline: "I build full stack products, from first screen to launch.",
    intro:
      "Full stack engineer working in Next.js, Node.js and PostgreSQL, with Python for AI tools. My client work includes a live US LLC formation platform and a hotel system handed over to a guesthouse in Nathia Gali.",
    facts: [
      { label: "Based in", value: "Islamabad, PK" },
      { label: "Time zone", value: "UTC+5" },
      { label: "Hours", value: "Can work US hours" },
      { label: "Degree", value: "BS Computer Science" },
    ],
    stats: [
      { value: "2", label: "paid client platforms delivered" },
      { value: "14 modules", label: "hotel system handed over to the client" },
      { value: "3 roles", label: "dashboards on the EAZ platform" },
      { value: "AI intern", label: "image search and resume scoring at PIEAS" },
    ],
    stack: [
      {
        title: "Frontend",
        tools: "React, Next.js, TypeScript, Tailwind, shadcn/ui, Zustand",
      },
      {
        title: "Backend",
        tools: "Node.js, Express, Prisma, Sequelize, REST, JWT, Socket.IO",
      },
      { title: "Data", tools: "PostgreSQL, Supabase, MongoDB, MySQL" },
      { title: "AI and Python", tools: "Python, Django, OpenCV, PyTorch" },
    ],
    contact: {
      heading: "Hiring a remote engineer?",
      line: "I reply within a day. I can join calls in your morning if you are in Europe or US East.",
    },
  },

  // Page B: founder page (/work-with-me)
  founders: {
    seo: {
      title: "Work with Muhammad Kaif",
      description:
        "I build web apps for founders: customer portals, booking and payments, and internal tools with AI.",
    },
    nav: [
      { href: "#services", label: "What I build" },
      { href: "#case", label: "Case study" },
      { href: "#process", label: "Process" },
      { href: "#pricing", label: "Pricing" },
    ],
    eyebrow: "Full stack product engineer · Remote",
    headline: ["You bring the business.", "I build the product."],
    intro:
      "I design and ship web apps for founders: customer portals, booking and payment systems, and internal tools with AI built in. One engineer, from first call to launch.",
    trustLine: "Based in Islamabad, UTC+5. Works your morning hours.",
    // First screen of theeaz.com, shown uncropped in the hero frame.
    // imageWidth and imageHeight must be the file's real pixel size.
    heroShot: {
      image: "/eaz-hero.png",
      imageWidth: 1440,
      imageHeight: 640,
      domain: "theeaz.com",
      caption: "Live client platform · built end to end",
    },
    // Client names for the "Built for" strip. Add a new client to the end.
    builtFor: [
      "EAZ LLC Formation",
      "Rockingham Guest House",
      "Eco-Savvy Services",
    ],
    services: [
      {
        icon: LayoutDashboard,
        title: "Customer platforms",
        text: "Sign up, onboarding, dashboards and role-based admin. Your customers self-serve instead of messaging you.",
      },
      {
        icon: CalendarDays,
        title: "Booking and payments",
        text: "Bookings, card payments with verified webhooks, and Easypaisa or JazzCash payments with proof upload and admin approval.",
      },
      {
        icon: Sparkles,
        title: "Internal tools and AI",
        text: "Replace spreadsheets and WhatsApp threads. Add AI where it saves time, like document scoring or image search.",
      },
    ],
    process: [
      {
        step: "Call",
        title: "20 min scoping call",
        text: "We agree what to build first and what can wait.",
      },
      {
        step: "Plan",
        title: "Written plan and price",
        text: "Screens, features and a fixed quote within 48 hours.",
      },
      {
        step: "Build",
        title: "Weekly demos",
        text: "A live preview link from week one. You see progress, not promises.",
      },
      {
        step: "Launch",
        title: "Launch and handover",
        text: "Deployed, documented, and yours. Support after launch.",
      },
    ],
    cta: {
      heading: "Have an idea or a messy process?",
      line: "Tell me what you want to build. You get a plan and a price, free.",
    },
  },

  // Prices stay empty until Kaif sets them. Empty shows "Ask for a quote".
  pricing: { fixed: "", monthly: "", hourly: "" },
  pricingPlans: [
    { key: "fixed", title: "Fixed scope build", highlighted: false },
    { key: "monthly", title: "Monthly product engineer", highlighted: true },
    { key: "hourly", title: "Join your team", highlighted: false },
  ],

  caseStudy: {
    client: "Rockingham Guest House",
    title:
      "A 14-module booking system for a guesthouse that ran on WhatsApp and Google Sheets",
    problem:
      "Before this project, Rockingham Guest House in Nathia Gali took bookings through phone calls, WhatsApp and Google Sheets.",
    built:
      "With one teammate, I built a 14-module system. It lets guests book a room or the whole house for 2 to 7 days and pay by card through SafePay, or by Easypaisa and JazzCash with proof upload and admin approval. It has separate dashboards for guests, admins and the owner.",
    result: "Built, tested and handed over to the client.",
    // One true number, shown in amber under the result when filled.
    // Rockingham is not live, so leave this empty unless the number does
    // not depend on the system being in use.
    resultNumber: "",
    // The quote row shows only when quote is filled. Use a real quote only.
    quote: "",
    // Example: "Owner name, Rockingham Guest House"
    quoteAuthor: "",
  },
  skills: {
    languages: ["JavaScript", "TypeScript", "Python", "SQL"],
    frontend: [
      "HTML",
      "CSS",
      "React.js",
      "Next.js",
      "Redux",
      "Zustand",
      "Axios",
      "Tailwind CSS",
      "Shadcn UI",
      "Bootstrap",
    ],
    backend: [
      "Node.js",
      "Express.js",
      "Django",
      "Prisma",
      "Sequelize",
      "Mongoose",
      "Socket.IO",
      "REST APIs",
      "JSON Web Token (JWT)",
    ],
    databases: ["PostgreSQL", "Supabase", "MongoDB", "MySQL", "SQLite"],
    tools: [
      "VS Code",
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
      "Figma",
      "Resend",
      "SafePay",
      "Cloudinary",
      "OpenCV",
    ],
  },
  contact: {
    email: "muhammadkaif1193@gmail.com",
    tel: "+923255422544",
    // Calendly link for the founder page. Empty means buttons point to #book.
    calendly: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mKaif1193",
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mkaif56",
      },
      X: {
        name: "X",
        url: "https://x.com/mkaif56",
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/mkaif056",
      },
      Facebook: {
        name: "Facebook",
        // url: "https://web.facebook.com/profile.php?id=61562057890982", // My Facebook Page URL
        url: "https://www.facebook.com/mKaif056", // My Facebook Profile URL
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/923255422544",
      },
      Email: {
        name: "Send Email",
        url: "mailto:muhammadkaif1193@gmail.com",
      },
    },
  },
  work: [
    {
      company: "Freelance",
      href: "https://mkaif.vercel.app/",
      badges: [],
      location: "Remote",
      title: "Freelance Software Engineer",
      role: "Software Engineer",
      companyShort: "Freelance",
      period: "Feb 2025 to now",
      summary:
        "Built the EAZ LLC Formation platform end to end, plus a booking website for another client.",
      logoUrl: "",
      start: "Feb 2025",
      end: "Present",
      description:
        "I build full stack websites for clients. For EAZ LLC Formation, a company that sets up US LLCs, I built the whole platform with Next.js, Express, Prisma, Supabase and Resend: customers pick a state, see its filing fee, order, and track everything from their own dashboard. I also built a booking website for another client with Next.js, Node.js, Tailwind CSS and Supabase, so they can manage bookings online.",
    },
    {
      company: "Eco-Savvy Services (Private) Ltd",
      href: "",
      badges: [],
      location: "Islamabad, Pakistan",
      title: "Full Stack Engineer",
      logoUrl: "/eco-savvy-logo.jpg",
      role: "Full Stack Engineer",
      companyShort: "Eco-Savvy Services",
      period: "Sep 2025 to Jul 2026",
      summary:
        "Built a 14-module hotel management system with one teammate and handed it over to a guesthouse in Nathia Gali.",
      start: "Sep 2025",
      end: "Jul 2026",
      description:
        "Final year project built under a company collaboration agreement. With one teammate, I built the Rockingham Hotel Management System, a 14-module app for a guesthouse in Nathia Gali that was running bookings through phone calls, WhatsApp and Google Sheets. It has SafePay card payments with verified webhooks, Easypaisa and JazzCash proof upload with admin approval, JWT login, and role-based dashboards for guests, admins and the owner. The finished system was handed over to the client.",
    },
    {
      company: "Pakistan Institute of Engineering and Applied Sciences (PIEAS)",
      href: "https://www.pieas.edu.pk/",
      badges: [],
      location: "Islamabad, Pakistan",
      title: "Artificial Intelligence Engineer",
      role: "AI Engineer Intern",
      companyShort: "PIEAS",
      period: "Jul to Sep 2025",
      summary:
        "Worked on image search and pattern matching in Python and OpenCV, and wrote a resume matching algorithm.",
      logoUrl: "/pieas-logo-isl.jpg",
      start: "Jul 2025",
      end: "Sep 2025",
      description:
        "I worked on image processing, pattern matching and image search in Python and OpenCV, and wrote a resume matching algorithm that checks how well a resume fits a job description. The Resume Analyzer and Image Search apps below came out of this internship.",
    },
    {
      company: "DevelopersHub Corporation",
      badges: [],
      href: "https://developershubcorp.com/",
      location: "Remote",
      title: "Full Stack Developer",
      logoUrl: "/developershub_corporation_logo.jpg",
      role: "Full Stack Developer",
      companyShort: "DevelopersHub",
      period: "Nov 2024 to Jan 2025",
      summary:
        "Built a MERN e-store with login, cart, checkout and orders in a 6-week remote internship.",
      start: "Nov 2024",
      end: "Jan 2025",
      description:
        "In this 6-week remote internship I built a MERN stack e-store with login, cart, checkout and orders. I wrote the REST API in Express on MongoDB and handled product images with Multer and Cloudinary.",
    },
  ],
  education: [
    {
      school:
        "Federal Urdu University of Arts, Science and Technology (FUUAST), Islamabad",
      href: "https://fuuastisb.edu.pk/",
      degree: "Bachelor's in Computer Science (BSCS)",
      logoUrl: "/federal-urdu-university-round-lo.png",
      start: "2022",
      end: "2026",
    },
    {
      school: "Chanab School and College, Islamabad",
      href: "",
      degree: "Intermediate in Computer Science (ICS)",
      logoUrl: "",
      start: "2020",
      end: "2022",
    },
  ],
  projects: [
    {
      title: "THE EAZ LLC Formation",
      featured: true,
      eyebrow: "Client project · Live · 2026",
      summary:
        "A US LLC formation platform. Customers pick a state, see its filing fee, order, and track everything from their own dashboard.",
      problem: "",
      bullets: [
        "Multi-step onboarding wizard, through payment verification, to fulfilment",
        "Three role-based dashboards for customers, supervisors and admins",
        "A concurrency-safe request queue and automated compliance reminders",
      ],
      liveUrl: "https://theeaz.com",
      codeUrl: "",
      dates: "Sep 02, 2026",
      href: "https://theeaz.com",
      active: true,
      description:
        "THE EAZ LLC Formation is a full-stack US LLC formation platform built with Next.js, TypeScript and Node.js/Express (PostgreSQL). The application handles the full journey from a multi-step onboarding wizard through payment verification to fulfilment, with three role-based dashboards for customers, supervisors and admins. Secure Supabase authentication, a concurrency-safe request claiming queue, automated compliance reminders, and a data-driven service catalog allow for a flexible, scalable architecture.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Supabase",
        "Supabase Storage",
        "Supabase Auth",
        "Prisma",
        "Resend",
      ],
      image: "/THE EAZ LLC.png",
      imageWidth: 1831,
      imageHeight: 730,
      video: "",
    },
    {
      title: "Rockingham Hotel Management System",
      featured: true,
      eyebrow: "Client handover · Eco-Savvy · 2026",
      summary:
        "A 14-module hotel management system for a guesthouse in Nathia Gali, built with one teammate and handed over to the owner.",
      problem:
        "Before this project, the guesthouse took bookings through phone calls, WhatsApp and Google Sheets.",
      bullets: [
        "SafePay card payments with verified webhooks",
        "A booking and its payment save together or not at all",
        "Easypaisa and JazzCash payment proof upload with admin approval",
      ],
      liveUrl: "",
      codeUrl: "https://github.com/mKaif1193/HMS",
      dates: "Jul 2026",
      href: "https://github.com/mKaif1193/HMS",
      active: true,
      description:
        "A 14-module hotel management system for a guesthouse in Nathia Gali, built with one teammate as my final year project with Eco-Savvy. Guests can book a room or the whole house for 2 to 7 days. Card payments go through SafePay with verified webhooks, and a booking and its payment save together or not at all. Easypaisa and JazzCash work through payment proof upload with admin approval. JWT login and separate dashboards for guests, admins and the owner.",
      technologies: [
        "Next.js",
        "Tailwind CSS",
        "Express.js",
        "Sequelize",
        "PostgreSQL",
        "SafePay",
        "JWT",
      ],
      // Add a screenshot in /public and its pixel size to show it on "/".
      // With image empty, this row shows text only.
      image: "",
      imageWidth: 0,
      imageHeight: 0,
      video: "",
    },
    {
      title: "Resume Analyzer",
      featured: false,
      eyebrow: "AI · PIEAS internship · 2025",
      summary: "Scores each resume against a job description and explains why.",
      problem: "",
      bullets: [],
      liveUrl: "",
      codeUrl: "https://github.com/mKaif1193/Resume-Analyzer-App-PIEAS",
      dates: "Aug 10, 2025",
      href: "https://github.com/mKaif1193/Resume-Analyzer-App-PIEAS",
      active: true,
      description:
        "Built during my PIEAS internship with React.js, Django and SQLite. You upload resumes and type what the role needs, and the app scores each one and explains why. It was my first Django project, and it taught me how backend logic and the frontend fit together in a real app.",
      technologies: ["React.js", "Tailwind CSS", "SQLite", "Django", "OpenCV"],
      image: "/Resume Anlyzer Project (1).png",
      imageWidth: 1299,
      imageHeight: 817,
      video: "",
    },
    {
      title: "Image Search",
      featured: false,
      eyebrow: "AI · PIEAS internship · 2025",
      summary: "Search images by typing a caption or uploading a picture.",
      problem: "",
      bullets: [],
      liveUrl: "",
      codeUrl: "https://github.com/mKaif1193/Image-Search-App-PIEAS",
      dates: "Sep 18, 2025",
      href: "https://github.com/mKaif1193/Image-Search-App-PIEAS",
      active: true,
      description:
        "Built during my PIEAS internship. You can search images two ways: type a caption or upload a picture, and the app shows the closest matches. React.js on the frontend, Django and SQLite on the backend, OpenCV for image processing. It taught me file uploads, search features, and connecting the frontend with the backend.",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "SQLite",
        "Django",
        "OpenCV",
        "PyTorch",
      ],
      image: "/Image Searcher Project.png",
      imageWidth: 973,
      imageHeight: 811,
      video: "",
    },
    {
      title: "E-Store",
      featured: false,
      eyebrow: "MERN · DevelopersHub · 2025",
      summary:
        "A store with cart, Stripe checkout, order tracking and an admin panel.",
      problem: "",
      bullets: [],
      liveUrl: "https://estore-mkaif.vercel.app/",
      codeUrl: "https://github.com/mKaif1193/ecommerce-app",
      dates: "Jan 2025",
      href: "https://estore-mkaif.vercel.app/",
      active: true,
      description:
        "A full-stack MERN ecommerce store built during my DevelopersHub internship. Users can browse products, manage a cart, check out with Stripe, and track orders. It has secure login, product management and an admin panel, with product images stored on Cloudinary.",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Cloudinary",
        "Stripe",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
      image: "/estore.png",
      imageWidth: 1861,
      imageHeight: 811,
      video: "",
    },
  ],
} as const;
