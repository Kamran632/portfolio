// Edit this file only. Replace "#" with your real links when ready.
export const profile = {
  name: "Kamran Arshad",
  email: "kamranarshad3689@gmail.com",
  phone: "+92-307-9960816",
  linkedin: "https://www.linkedin.com/in/kamran-arshad-227560274/",
  github: "https://github.com/Kamran632",
  cv: "/Kamran_Arshad_CV.pdf",
};

export type Project = {
  title: string;
  kind: string;
  desc: string;
  tags: string[];
  live: string; // real https link, or "#" to show the "live soon / expired" page
  code: string; // real https link, or "#" to show the "private repository" page
  liveStatus?: "soon" | "expired"; // only used when live is "#"
  featured?: boolean;
};

// URL-friendly id used for /projects/<slug>/code and /projects/<slug>/live
export const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
export const isReal = (u: string) => /^https?:\/\//.test(u);

export const projects: Project[] = [
  {
    title: "PipLub",
    kind: "Live-streaming mobile app",
    featured: true,
    desc: "Built the Nest.js APIs behind seller workflows, authentication and live streaming, with real-time video through LiveKit and image storage on Cloudinary.",
    tags: ["Nest.js", "PostgreSQL", "Prisma", "LiveKit", "React Native"],
    live: "#",
    code: "#",
  },
  {
    title: "Blair Allen Financial",
    kind: "Finance website with AI chatbot",
    desc: "Next.js frontend on a Strapi backend with an AI chatbot for visitors. Delivered a week ahead of a two-month deadline.",
    tags: ["Next.js", "TypeScript", "Strapi", "Tailwind"],
    live: "https://www.blairallen.com",
    code: "#",
  },
  {
    title: "Smart Spray",
    kind: "E-commerce platform",
    desc: "50+ pages with Stripe payments, HubSpot CRM, Resend email automation and Google Maps for location features.",
    tags: ["React", "Strapi", "MongoDB", "Stripe"],
    live: "https://smartspray.io/",
    code: "#",
  },
  {
    title: "PrikshaGuru",
    kind: "Exam and attendance portal",
    desc: "30+ pages including an admin dashboard for online exams, attendance, results and past papers.",
    tags: ["Next.js", "Nest.js", "TypeScript"],
    live: "https://www.parikshagruh.com/login",
    code: "#",
  },
  {
    title: "Maidzly",
    kind: "Hiring platform, USA and Canada",
    desc: "Led the frontend: 50+ pages, fewer runtime errors and faster loads through pagination and solid error handling.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    live: "#",
    liveStatus: "expired",
    code: "#",
  },
  {
    title: "Gemini Chatbot",
    kind: "Custom chatbot web app",
    desc: "A customised chatbot built on the Gemini API (formerly Bard), with a responsive React interface and a Node.js backend.",
    tags: ["React", "Node.js", "Gemini API"],
    live: "#",
    code: "#",
  },
  {
    title: "Aghaz-e-Safar",
    kind: "Foundation website with admin panel",
    desc: "React frontend, Node.js APIs and a secured admin dashboard so the client can edit content, deployed by hand on a VPS.",
    tags: ["React", "Node.js", "MongoDB", "VPS"],
    live: "#",
    liveStatus: "expired",
    code: "#",
  },
];

export const experience = [
  {
    when: "Jan 2026 to now",
    role: "Software Engineer, Remote",
    text: "Full-stack apps for retail, hospitality and logistics clients. Real-time video and chat with LiveKit, and a parcel-tracking system with live status updates.",
  },
  {
    when: "Jun to Dec 2025",
    role: "Software Engineer, Percepco Technologies",
    text: "Scoped features with 5+ clients from requirements to Nest.js APIs and Next.js screens. Introduced sprints and a pull-request checklist.",
  },
  {
    when: "Jan to May 2025",
    role: "MERN Developer, Samsoft Technologies",
    text: "Built 50+ responsive pages and connected HubSpot, Resend and Google Maps.",
  },
  {
    when: "Jul 2023 to Dec 2024",
    role: "Software Engineer, 1011 Technologies",
    text: "Main technical contact for 5+ client accounts. Ran weekly demos and brought agile rituals to the team.",
  },
  {
    when: "Jan to Jul 2023",
    role: "MERN Intern, Alright Tech",
    text: "Reusable React components that cut page load times.",
  },
];

export const skills: Record<string, string[]> = {
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Redux Toolkit",
  ],
  Backend: ["Node.js", "Nest.js", "Express.js", "REST APIs", "Strapi"],
  Data: ["PostgreSQL", "MongoDB", "Prisma"],
  Integrations: [
    "LiveKit",
    "Stripe",
    "HubSpot",
    "Resend",
    "Google Maps",
    "Cloudinary",
  ],
};
