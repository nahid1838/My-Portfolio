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
    "https://drive.google.com/file/d/18k-Uo-7OBvw68NQ3TzIprgpSMl4QsSVP/view?usp=sharing",
  availability: "Available for Freelance",
  responseTime: "Within 24 hours",
  profileImage: "/images/profile.png",
  copyrightName: "Nadiul Islam Nahid",
  githubUsername: "nahid1838",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/nahid1838" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nadiul-islam-nahid/" },
  { label: "Email", href: "mailto:md.nahid186502@gmail.com" },
  { label: "Resume", href: site.resumeDrive },
];

export const about = {
  eyebrow: "About Me",
  title: "Building Digital Solutions That Make a Difference",
  intro:
    "Hi, I'm Nadiul Islam Nahid, a web developer based in Dhaka, Bangladesh. I'm training to become a Full Stack Developer through Programming Hero's Complete Web Development course (Batch 14), building complete web applications from interface to database.",
  blocks: [
    {
      title: "My Journey",
      text: "I started with HTML, CSS and JavaScript, then moved to Tailwind CSS, TypeScript and Next.js. I'm now growing on the backend with Node.js, Express.js, MongoDB and secure authentication using Better Auth. I learn by building, so every new concept becomes a real project deployed live on Vercel.",
    },
    {
      title: "What I Enjoy",
      text: "I enjoy crafting clean, responsive interfaces and connecting them to reliable backends. I care about details like readable code, smooth interactions and a clear structure, and I like solving problems one step at a time.",
    },
    {
      title: "Beyond Code",
      text: "Outside programming, I'm interested in web design and visual aesthetics, and I enjoy making cartoon-style video content. Both keep me creative and help me think more visually when I design websites.",
    },
    {
      title: "My Goal",
      text: "I'm aiming to grow into a professional full stack developer and contribute to real-world products. I'm open to internships, junior developer roles and freelance projects.",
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

export const projects = [
  {
    slug: "uk-job-board",
    title: "UK Job Board",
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
      "Responsive design for desktop, tablet, and mobile devices"
    ],

    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth"
    ],

    image: "/projects/uk-job-board.png",
    live: "https://uk-job-board-frontend.vercel.app",
    frontendRepo: "https://github.com/nahid1838/UK-Job-Board-Frontend",
    backendRepo: "https://github.com/nahid1838/UK-Job-Board-Backend",
  },
  {
    slug: "equipora",
    title: "Equipora",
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
      "Stripe"
    ],

    image: "/projects/equipora.png",
    live: "https://equipora-client-beta.vercel.app",
    frontendRepo: "https://github.com/nahid1838/Equipora-Frontend",
    backendRepo: "https://github.com/nahid1838/Equipora-Backend",
  },
  {
    slug: "togetherly",
    title: "Togetherly – Small Acts. Big Impact.",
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
