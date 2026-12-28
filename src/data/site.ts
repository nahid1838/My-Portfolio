import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman,
  SiHtml5,
  SiCss,
} from "react-icons/si";

/* ------------------------------------------------------------------
   Single source of truth for all editable site content.
   To change anything on the page (projects, skills, links...), edit
   this file — components read from here.
------------------------------------------------------------------- */

export const site = {
  brand: "NAHID",
  fullName: "Nadiul Islam Nahid",
  firstName: "Nadiul Islam",
  lastName: "Nahid",
  designation: "Full Stack Developer",
  tagline:
    "Hi, I am Nadiul Islam Nahid — I build fast, responsive and user-friendly web applications.",
  location: "Dhaka, Bangladesh",
  email: "md.nahid186502@gmail.com",
  phone: "01690197119",
  whatsapp: "01690197119",
  resume: "/resume/Nahid-Resume.pdf", // self-hosted PDF in /public/resume
  resumeDrive:
    "https://drive.google.com/file/d/1K1zI_leOE28Tva7ZHnmcAl68uPCjbPOM/view?usp=sharing",
  availability: "Available for Freelance",
  responseTime: "Within 24 hours",
  profileImage: "/images/profile.png",
  copyrightName: "Nadiul Islam Nahid",
  githubUsername: "nahid1838",
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/nahid1838" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nadiul-islam-nahid/" },
  { label: "Email", href: "mailto:md.nahid186502@gmail.com" },
  { label: "Resume", href: site.resumeDrive },
];

export const about = {
  eyebrow: "About Me",
  title: "Turning Ideas Into Modern Digital Experiences",
  intro:
    "Hi, I'm Nadiul Islam Nahid, a Full Stack Developer based in Dhaka, Bangladesh. I build modern, responsive, and scalable web applications, combining thoughtful user interfaces with reliable backend systems. I enjoy turning ideas into functional digital products that deliver meaningful user experiences.",
  blocks: [
    {
      title: "My Journey",
      text: "My journey into web development started with HTML, CSS, and JavaScript, gradually expanding into modern frontend and backend development. I have successfully completed the Complete Web Development Program (Batch 14) from Programming Hero, where I developed a strong foundation in full stack development. Since then, I've focused on building practical applications, working with REST APIs, database management, authentication systems, and role-based dashboards. I believe the best way to grow as a developer is through continuous learning and building real-world projects.",
    },
    {
      title: "What I Do",
      text: "I enjoy working across the full development stack, from crafting intuitive user interfaces to developing secure backend functionality. My work focuses on building responsive experiences, reliable application systems, interactive dashboards, and practical solutions that address real-world needs.",
    },
    {
      title: "What Drives Me",
      text: "I value clean, maintainable code, thoughtful architecture, and meaningful user experiences. I enjoy solving development challenges, exploring modern technologies, and continuously improving how I build applications. I'm also interested in using AI-powered development tools responsibly to improve productivity and problem-solving.",
    },
    {
      title: "Beyond Development",
      text: "Beyond coding, I'm passionate about web design, visual aesthetics, and exploring AI-powered tools to create engaging video content and creative digital experiences.",
    },
    {
      title: "What's Next?",
      text: "I'm continuously working to strengthen my technical skills and build meaningful digital products. I'm open to opportunities where I can contribute as a Junior Full Stack Developer, collaborate with talented teams, and grow through real-world development challenges.",
    },
  ],
  quickFacts: [
    { label: "Location", value: "Dhaka, Bangladesh" },
    { label: "Learning", value: "Programming Hero" },
    { label: "Focus", value: "Next.js, TypeScript, MongoDB" },
    { label: "Interests", value: "Web Design, Video Content" },
  ],
};

export const services = [
  {
    title: "Web Development",
    description:
      "Complete web applications built with Next.js, React and Node.js — from interface to database, deployed live on Vercel.",
  },
  {
    title: "Frontend Development",
    description:
      "Responsive, interactive user interfaces with React, Next.js, TypeScript and Tailwind CSS.",
  },
  {
    title: "Backend Development",
    description:
      "RESTful APIs, secure authentication with Better Auth and JWT, and MongoDB integration using Express.js.",
  },
];

export const skillBars = [
  { label: "JavaScript / TypeScript", pct: 95 },
  { label: "React / Next.js", pct: 92 },
  { label: "Node.js / Express", pct: 90 },
  { label: "MongoDB / SQL", pct: 85 },
  { label: "HTML / CSS / Tailwind", pct: 95 },
  { label: "Git & Deployment", pct: 80 },
];

export const techs: {
  name: string;
  icon: IconType;
  color: string;
}[] = [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "Express", icon: SiExpress, color: "#ffffff" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
    { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#ffffff" },
    { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
    { name: "CSS3", icon: SiCss, color: "#1572B6" },
  ];

export type ProjectCategory = "Full Stack" | "Frontend" | "Backend";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  projectType?: string;
  tagline?: string;
  description: string;
  overview: string;
  features: string[];
  tags: string[];
  image?: string;
  live?: string;
  frontendRepo?: string;
  backendRepo?: string;
};

export const projects: Project[] = [
  {
    slug: "nexora",
    title: "Nexora — Digital Marketplace",
    category: "Full Stack",
    featured: true,
    projectType: "Full Stack Digital Marketplace",
    tagline: "Discover. Create. Elevate.",
    description:
      "A modern digital products marketplace where creators can showcase and sell digital products, while buyers can discover, purchase, and securely download quality digital resources.",
    overview:
      "Nexora is a modern digital products marketplace where creators can showcase and sell digital products, while buyers can discover, purchase, and securely download quality digital resources. Built as a full-stack application with role-based dashboards for Buyers, Sellers, and Admins, Nexora covers product discovery, seller and product approval workflows, shopping cart and Stripe checkout, secure digital downloads, buyer reviews, marketplace analytics, and AI-powered product recommendations.",
    features: [
      "Digital product discovery with search, filtering, sorting, and pagination",
      "Buyer, Seller, and Admin role-based dashboards",
      "Seller applications and admin approval workflow",
      "Product management and product approval system",
      "Secure authentication and role-based authorization",
      "Shopping cart and checkout functionality",
      "Stripe payment integration",
      "Secure digital product downloads",
      "Buyer reviews and ratings",
      "Sales, earnings, and marketplace analytics",
      "AI-powered product recommendations",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Better Auth",
      "JWT",
      "TanStack Query",
      "Axios",
      "ImgBB",
      "Supabase Storage",
      "Stripe",
    ],
    image: "/projects/nexora.jpg",
    live: "https://nexora-client-mocha.vercel.app",
    frontendRepo: "https://github.com/nahid1838/Nexora-Frontend",
    backendRepo: "https://github.com/nahid1838/Nexora-Backend",
  },
  {
    slug: "equipora",
    title: "Equipora",
    category: "Full Stack",
    featured: true,
    projectType: "Equipment Rental Marketplace",
    description:
      "A full-stack equipment rental marketplace where users can discover, rent, and manage equipment across multiple categories, while owners can list and manage their rental products.",

    overview:
      "Equipora is a full-stack equipment rental marketplace built to connect equipment owners with customers looking for rental solutions. Users can explore equipment across categories such as Construction, Photography, Vehicles & Transportation, Agriculture, Electronics, and Events. Customers can book equipment for daily, weekly, or monthly periods, while equipment owners can manage their listings and rental requests. The platform also includes an admin dashboard for managing users, equipment, and platform activities. Developing Equipora helped me gain practical experience with authentication, payment integration, booking management, REST APIs, database operations, and role-based authorization.",

    features: [
      "Role-based authentication for Customers, Owners, and Admins",
      "Equipment listing and management for equipment owners",
      "Equipment browsing by category with search and filtering",
      "Daily, weekly, and monthly rental options",
      "Rental booking and availability management",
      "Booking approval and rejection workflow",
      "Stripe Checkout payment integration",
      "Image uploads using ImgBB",
      "Customer reviews and ratings",
      "Dedicated dashboards for Customers, Owners, and Admins",
      "Responsive light and dark theme",
    ],

    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],

    image: "/projects/equipora.png",
    live: "https://equipora-client-beta.vercel.app",
    frontendRepo: "https://github.com/nahid1838/Equipora-Frontend",
    backendRepo: "https://github.com/nahid1838/Equipora-Backend",
  },
  {
    slug: "uk-job-board",
    title: "UK Job Board",
    category: "Full Stack",
    featured: true,
    projectType: "Recruitment Platform",
    description:
      "A full-stack job portal connecting job seekers with employers across the UK, featuring job listings, company profiles, application management, and role-based dashboards.",

    overview:
      "UK Job Board is a full-stack recruitment platform designed to simplify the job search and hiring process in the United Kingdom. Job seekers can explore opportunities, discover companies, and manage their job applications, while employers can create company profiles, publish job vacancies, and manage applicants. The platform also includes an admin dashboard for managing users, approving employer applications, and maintaining platform activities. Building this project strengthened my understanding of authentication, role-based access control, database management, and full-stack application development.",

    features: [
      "Google and GitHub authentication with secure account management",
      "Role-based dashboards for Job Seekers, Employers, and Admins",
      "Job posting, browsing, searching, and filtering functionality",
      "Job application and application status management",
      "Employer registration and admin approval workflow",
      "Company profiles and detailed job information",
      "CV upload and management for job seekers",
      "Responsive design for desktop, tablet, and mobile devices",
    ],

    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],

    image: "/projects/uk-job-board.png",
    live: "https://uk-job-board-frontend.vercel.app",
    frontendRepo: "https://github.com/nahid1838/UK-Job-Board-Frontend",
    backendRepo: "https://github.com/nahid1838/UK-Job-Board-Backend",
  },
  {
    slug: "togetherly",
    title: "Togetherly – Small Acts. Big Impact.",
    category: "Full Stack",
    featured: false,
    description:
      "A community-driven social events platform where people create, explore and join meaningful events to support local communities and make a positive impact.",
    overview:
      "Togetherly encourages people to make a difference through small acts of kindness, community participation and meaningful connections. Users can register, publish their own community events, discover upcoming events and join them to connect with other participants. Event creators get full control to edit or delete their events, and every user can update their profile name and image. I built it with Next.js (App Router) and TypeScript on the frontend, BetterAuth with JWT for authentication, and an Express + MongoDB backend.",
    features: [
      "Secure user registration and login with BetterAuth",
      "Create and publish community events (authenticated users)",
      "Explore upcoming social events and join them",
      "Manage events: view, edit and delete your own events",
      "Update profile name and profile image",
      "Fully responsive on desktop, tablet and mobile",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "BetterAuth",
      "JWT",
      "Express.js",
      "MongoDB",
    ],
    image: "/projects/togetherly.png",
    live: "https://togetherly-frontend.vercel.app/",
    frontendRepo: "https://github.com/nahid1838/A8-Togetherly-Frontend",
    backendRepo: "https://github.com/nahid1838/Togetherly-Backend",
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .slice(0, 3);

export const projectCategories: ProjectCategory[] = Array.from(
  new Set(projects.map((project) => project.category)),
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const contact = {
  eyebrow: "Get in Touch",
  title: "Let's Build Something Amazing Together",
  text: "Have a project in mind? Drop me a message and I'll get back to you within 24 hours.",
  projectTypes: [
    "Web Application",
    "Frontend Development",
    "Backend Development",
    "Other",
  ],
  budgetRanges: ["Under $100", "$100 – $500", "$500 – $1000", "$1000+"],
  info: [
    { label: "Email", value: "md.nahid186502@gmail.com", href: "mailto:md.nahid186502@gmail.com" },
    { label: "Phone (WhatsApp)", value: "01690197119", href: "tel:+8801690197119" },
    { label: "Location", value: "Dhaka, Bangladesh", href: "" },
    { label: "Response Time", value: "Within 24 hours", href: "" },
  ],
};
