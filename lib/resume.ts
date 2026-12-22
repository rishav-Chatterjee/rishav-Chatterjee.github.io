// Single source of truth for everything on the page. Keep in sync with
// public/Rishav_Resume.pdf.

export const SITE_URL = "https://rishav-chatterjee.github.io";
export const RESUME_PATH = "/Rishav_Resume.pdf";
export const RESUME_FILENAME = "Rishav_Chatterjee_Resume.pdf";

export const profile = {
  name: "Rishav Chatterjee",
  role: "Full-Stack Engineer",
  email: "iamrishav2606@gmail.com",
  linkedin: "https://www.linkedin.com/in/iamrishavchatterjee",
  github: "https://github.com/rishav-Chatterjee",
  x: "https://x.com/Rishav_Chatter",
  location: "West Bengal, India (UTC+5:30)",
};

export const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const results = [
  { value: "7 years", label: "building and shipping production web applications" },
  { value: "6 apps", label: "delivered end to end: 2 full-stack MERN, 4 Next.js" },
  { value: "40%", label: "shorter update delays with live WebSocket commenting" },
  { value: "Up to 15%", label: "improvement in page load and rendering performance" },
];

export const experience = {
  role: "Full-Stack Developer",
  company: "DigiAIR Technologies & Analytics Pvt. Ltd.",
  period: "July 2019 – Present",
  highlights: [
    {
      title: "Product delivery",
      text: "Delivered 6 production applications end to end (2 full-stack MERN products and 4 Next.js frontends), improving platform stability and user engagement across multiple product lines.",
    },
    {
      title: "Real-time systems",
      text: "Engineered and optimized WebSocket endpoints and REST APIs for chat, whiteboard, and collaboration tools, cutting end-to-end response time from 800 ms to 740 ms in live multi-user sessions.",
    },
    {
      title: "Shared components",
      text: "Architected a reusable library of 6+ frontend and backend modules, adopted across 5 production projects, reducing redundant work and keeping the codebase consistent.",
    },
    {
      title: "Performance",
      text: "Improved page load and rendering performance by up to 15% through component-level optimization, memoization, caching, and efficient state management.",
    },
    {
      title: "Release quality",
      text: "Worked with product and QA teams to streamline release cycles, reducing post-deployment issues by 8–12% through better testing practices and documentation.",
    },
  ],
};

export const projects = [
  {
    id: "commerce",
    title: "E-commerce application",
    summary:
      "A full-stack store, from product catalog to checkout, on a modular NestJS backend.",
    highlights: [
      "Built REST APIs for products, user accounts, cart, order processing, and checkout.",
      "Secured them with JWT authentication, protected routes, role-based access control, and request validation.",
      "Centralized exception handling, middleware, and response structures to make the backend easier to maintain.",
      "Built the responsive React frontend with Redux state management, then configured and deployed both services to production.",
    ],
    tech: ["React", "Redux", "TypeScript", "Tailwind CSS", "Node.js", "NestJS", "Express.js", "JWT"],
  },
  {
    id: "canvas",
    title: "Real-time collaborative canvas",
    summary:
      "A shared drawing app built on Excalidraw and WebSockets, where several people draw at once.",
    highlights: [
      "Synced simultaneous drawing smoothly between multiple users.",
      "Designed a scalable Redux Toolkit architecture for canvas state, shapes, strokes, and collaboration logic.",
    ],
    tech: ["Next.js", "React", "Redux Toolkit", "WebSockets"],
  },
  {
    id: "comments",
    title: "Plug-and-play comment library",
    summary:
      "A reusable commenting module with threads and live updates that drops into any project.",
    highlights: [
      "Reduced update delays by 40% with WebSocket-based live commenting.",
      "Supported threaded comments, real-time updates, and cross-project integration.",
    ],
    tech: ["Next.js", "TypeScript", "Redux Toolkit", "WebSockets"],
  },
] as const;

export const skills = [
  { group: "Frontend", items: ["JavaScript", "TypeScript", "React", "Next.js", "Redux Toolkit", "TanStack Query"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Express.js", "REST APIs", "WebSockets"] },
  { group: "Databases", items: ["MongoDB", "PostgreSQL"] },
  { group: "DevOps and tools", items: ["Docker", "AWS", "Git"] },
  { group: "UI libraries", items: ["Tailwind CSS", "shadcn/ui", "Bootstrap"] },
  { group: "Testing and practices", items: ["Unit testing (Jest)", "Agile/Scrum", "Code reviews"] },
];

export const education = [
  {
    degree: "Bachelor of Technology (B.Tech), Computer Science and Technology",
    school: "Abacus Institute of Engineering and Management",
    period: "Sep 2019 – Aug 2022",
  },
  {
    degree: "Diploma, Computer Science and Technology",
    school: "Technique Polytechnic Institute",
    period: "Sep 2016 – Aug 2019",
  },
];
