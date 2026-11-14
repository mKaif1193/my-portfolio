import { Icons } from "@/components/Icons";
import {
  HomeIcon,
  GraduationCapIcon,
  FolderClosedIcon,
  PhoneIcon,
  BriefcaseIcon,
} from "lucide-react";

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
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "#education", icon: GraduationCapIcon, label: "Education" },
    { href: "#work", icon: BriefcaseIcon, label: "Work" },
    // { href: "#testimonials", icon: MessageCircleIcon, label: "Testimonials" },
    { href: "#projects", icon: FolderClosedIcon, label: "Projects" },
    { href: "#contact", icon: PhoneIcon, label: "Contact" },
  ],
  contact: {
    email: "muhammadkaif1193@gmail.com",
    tel: "+923255422544",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/mKaif1193",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mkaif56",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/mkaif56",
        icon: Icons.x,
        navbar: true,
      },
      Instagram: {
        name: "Instagram",
        url: "https://www.instagram.com/mkaif056",
        icon: Icons.instagram,
        navbar: true,
      },
      Facebook: {
        name: "Facebook",
        // url: "https://web.facebook.com/profile.php?id=61562057890982", // My Facebook Page URL
        url: "https://www.facebook.com/mKaif056", // My Facebook Profile URL
        icon: Icons.facebook,
        navbar: true,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/923255422544",
        icon: Icons.whatsapp,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:muhammadkaif1193@gmail.com",
        icon: Icons.email,
        navbar: false,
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
      title: "Artificial Intelligence Intern",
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
      title: "Full Stack Development Intern",
      logoUrl: "/developershub_corporation_logo.jpg",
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
      title: "THE EAZ LLC",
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
      links: [],
      image: "/THE EAZ LLC.png",
      video: "",
    },
    {
      title: "Rockingham Hotel Management System",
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
      links: [
        {
          type: "Github",
          href: "https://github.com/mKaif1193/HMS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Resume Analyzer App",
      dates: "Aug 10, 2025",
      href: "https://github.com/mKaif1193/Resume-Analyzer-App-PIEAS",
      active: true,
      description:
        "Built during my PIEAS internship with React.js, Django and SQLite. You upload resumes and type what the role needs, and the app scores each one and explains why. It was my first Django project, and it taught me how backend logic and the frontend fit together in a real app.",
      technologies: ["React.js", "Tailwind CSS", "SQLite", "Django", "OpenCV"],
      links: [
        {
          type: "Github",
          href: "https://github.com/mKaif1193/Resume-Analyzer-App-PIEAS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Resume Anlyzer Project (1).png",
      video: "",
    },
    {
      title: "Image Search App",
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
      links: [
        {
          type: "Github",
          href: "https://github.com/mKaif1193/Image-Search-App-PIEAS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Image Searcher Project.png",
      video: "",
    },
    {
      title: "E-Store - A Powerful and Scalable Ecommerce Platform",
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
      links: [
        {
          type: "Website",
          href: "https://estore-mkaif.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Github",
          href: "https://github.com/mKaif1193/ecommerce-app",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/estore.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Hack Western 5",
      dates: "November 23rd - 25th, 2018",
      location: "London, Ontario",
      description:
        "Developed a mobile application which delivered bedtime stories to children using augmented reality.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The North",
      dates: "September 14th - 16th, 2018",
      location: "Waterloo, Ontario",
      description:
        "Developed a mobile application which delivers university campus wide events in real time to all students.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "FirstNet Public Safety Hackathon",
      dates: "March 23rd - 24th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a mobile application which communcicates a victims medical data from inside an ambulance to doctors at hospital.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
    {
      title: "DeveloperWeek Hackathon",
      dates: "February 3rd - 4th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a web application which aggregates social media data regarding cryptocurrencies and predicts future prices.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/cryptotrends/cryptotrends",
        },
      ],
    },
    {
      title: "HackDavis",
      dates: "January 20th - 21st, 2018",
      location: "Davis, California",
      description:
        "Developed a mobile application which allocates a daily carbon emission allowance to users to move towards a sustainable environment.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/my6footprint",
        },
        {
          title: "ML",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/my6footprint-machine-learning",
        },
        {
          title: "iOS",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/CarbonWallet",
        },
        {
          title: "Server",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/wallet6-server",
        },
      ],
    },
    {
      title: "ETH Waterloo",
      dates: "October 13th - 15th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a blockchain application for doctors and pharmacists to perform trustless transactions and prevent overdosage in patients.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
      links: [
        {
          title: "Organization",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ethdocnet",
        },
      ],
    },
    {
      title: "Hack The North",
      dates: "September 15th - 17th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a virtual reality application allowing users to see themselves in third person.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Streamer Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/htn2017",
        },
        {
          title: "Client Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/RTSPClient",
        },
      ],
    },
    {
      title: "Hack The 6ix",
      dates: "August 26th - 27th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed an open platform for people shipping items to same place to combine shipping costs and save money.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ShareShip/ShareShip",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://share-ship.herokuapp.com/",
        },
      ],
    },
    {
      title: "Stupid Hack Toronto",
      dates: "July 23rd, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a chrome extension which tracks which facebook profiles you have visited and immediately texts your girlfriend if you visited another girls page.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nsagirlfriend/nsagirlfriend",
        },
      ],
    },
    {
      title: "Global AI Hackathon - Toronto",
      dates: "June 23rd - 25th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a python library which can be imported to any python game and change difficulty of the game based on real time emotion of player. Uses OpenCV and webcam for facial recognition, and a custom Machine Learning Model trained on a [Kaggle Emotion Dataset](https://www.kaggle.com/c/challenges-in-representation-learning-facial-expression-recognition-challenge/leaderboard) using [Tensorflow](https://www.tensorflow.org/Tensorflow) and [Keras](https://keras.io/). This project recieved 1st place prize at the Global AI Hackathon - Toronto and was also invited to demo at [NextAI Canada](https://www.nextcanada.com/next-ai).",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/TinySamosas/",
        },
      ],
    },
    {
      title: "McGill AI for Social Innovation Hackathon",
      dates: "June 17th - 18th, 2017",
      location: "Montreal, Quebec",
      description:
        "Developed realtime facial microexpression analyzer using AI",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
      links: [],
    },
    {
      title: "Open Source Circular Economy Days Hackathon",
      dates: "June 10th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/genecis",
        },
      ],
    },
    {
      title: "Make School's Student App Competition 2017",
      dates: "May 19th - 21st, 2017",
      location: "International",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Medium Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "HackMining",
      dates: "May 12th - 14th, 2017",
      location: "Toronto, Ontario",
      description: "Developed neural network to optimize a mining process",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
      links: [],
    },
    {
      title: "Waterloo Equithon",
      dates: "May 5th - 7th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "SpaceApps Waterloo",
      dates: "April 28th - 30th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/earthwatch",
        },
      ],
    },
    {
      title: "MHacks 9",
      dates: "March 24th - 26th, 2017",
      location: "Ann Arbor, Michigan",
      description:
        "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/threejs-planes",
        },
      ],
    },
    {
      title: "StartHacks I",
      dates: "March 4th - 5th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
      win: "1st Place Winner",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-ionic",
        },
        {
          title: "Source (Server)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-rails",
        },
      ],
    },
    {
      title: "QHacks II",
      dates: "February 3rd - 5th, 2017",
      location: "Kingston, Ontario",
      description:
        "Developed a mobile game which enables city-wide manhunt with random lobbies",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/human-huntr-react-native",
        },
        {
          title: "Source (API)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/human-huntr-rails",
        },
      ],
    },
    {
      title: "Terrible Hacks V",
      dates: "November 26th, 2016",
      location: "Waterloo, Ontario",
      description:
        "Developed a mock of Windows 11 with interesting notifications and functionality",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
        },
      ],
    },
    {
      title: "Portal Hackathon",
      dates: "October 29, 2016",
      location: "Kingston, Ontario",
      description:
        "Developed an internal widget for uploading assignments using Waterloo's portal app",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/UWPortalSDK/crowmark",
        },
      ],
    },
  ],
  testimonials: [
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
      img: "/profile.svg",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
      img: "/profile.svg",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
      img: "/profile.svg",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
      img: "/profile.svg",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Michael Johnson",
      title: "Director of AlphaStream Technologies",
      img: "/profile.svg",
    },
  ],
  companies: [
    {
      id: 1,
      name: "cloudinary",
      img: "/cloud.svg",
      nameImg: "/cloudName.svg",
    },
    {
      id: 2,
      name: "appwrite",
      img: "/app.svg",
      nameImg: "/appName.svg",
    },
    {
      id: 3,
      name: "HOSTINGER",
      img: "/host.svg",
      nameImg: "/hostName.svg",
    },
    {
      id: 4,
      name: "stream",
      img: "/s.svg",
      nameImg: "/streamName.svg",
    },
    {
      id: 5,
      name: "docker.",
      img: "/dock.svg",
      nameImg: "/dockerName.svg",
    },
  ],
} as const;
