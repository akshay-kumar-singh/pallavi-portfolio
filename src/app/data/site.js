/* Everything personal on the site lives in src/app/data — edit the words here, not in the
   components. A link left as "" is hidden on the page until it is filled in. */

export const site = {
  name: "Pallavi Sah",
  initials: "PS",
  role: "Software Engineer",
  location: "Bengaluru, India",
  email: "pallavisah1711@gmail.com",
  linkedin: "", // TODO: LinkedIn profile link, e.g. "https://www.linkedin.com/in/<username>/"
  github: "", // TODO: GitHub profile link, e.g. "https://github.com/<username>"
  resume: "/Pallavi_Sah_Resume.pdf",
  // Placeholder illustration. To use a real photo, put it in public/images/ and change this path.
  photo: "/images/avatar.jpg",
  tagline: "I build fast, reliable web apps with",
  taglineAccent: "React, Next.js & TypeScript.",
  description:
    "Pallavi Sah, Software Engineer in Bengaluru, building fast, reliable web apps with React.js, Next.js, and TypeScript.",
  summary:
    "Software Engineer at Inversa Technosoft, building production web applications for fintech, e-commerce, and e-learning clients, following a software engineering internship at Paywize, a fintech company. I focus on fast page loads, clean reusable components, and reliable API integration.",
  stack: ["React.js", "Next.js", "TypeScript"],
  stats: [
    { value: "1+ yr", label: "Shipping production frontends" },
    { value: "40%", label: "Faster initial page load" },
    { value: "35%", label: "Fewer duplicate API requests" },
    { value: "3", label: "Client industries" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a frontend-focused software engineer in Bengaluru. I enjoy turning designs and API contracts into screens that feel quick, stay consistent, and are easy for the next developer to work on.",
    "At Inversa Technosoft I build React.js and Next.js frontends for client platforms in fintech, e-commerce, and e-learning. Before that, as a software engineering intern at Paywize, I worked on a payments platform's Collections, Connected Banking, and Payouts modules.",
    "I like measuring before I optimise — checking what a page loads and how often it calls the API — and fixing the cause rather than the symptom. Outside work I build full-stack side projects to go deeper on things I use every day.",
  ],
  facts: [
    { label: "Role", value: "Software Engineer" },
    { label: "Company", value: "Inversa Technosoft" },
    { label: "Experience", value: "1+ year" },
    { label: "Education", value: "BCA · CGPA 8.67" },
    { label: "Location", value: "Bengaluru, India" },
    { label: "Open to", value: "Frontend / full-stack roles" },
  ],
  focus: [
    {
      icon: "bolt",
      title: "Fast pages",
      text: "Code splitting by route, lazy-loaded images and memoized tables.",
    },
    {
      icon: "data",
      title: "Smart data fetching",
      text: "React Query caching, debounced search and server-side pagination.",
    },
    {
      icon: "blocks",
      title: "Reusable components",
      text: "Shared tables, filters, modals and badges that keep the UI consistent.",
    },
    {
      icon: "devices",
      title: "Mobile-first layouts",
      text: "Responsive Tailwind CSS screens for phone, tablet and desktop.",
    },
  ],
};

export const skills = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "TypeScript", "Tailwind CSS", "Chart.js", "Framer Motion", "HTML5", "CSS3"],
  },
  { title: "State & Data", items: ["Redux", "TanStack React Query", "Context API"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Webhooks", "GitHub REST API"] },
  { title: "Databases", items: ["MongoDB", "Mongoose"] },
  { title: "AI & Integrations", items: ["LLM APIs (Gemini, Mistral)", "Judge0 API", "Monaco Editor", "Excalidraw"] },
  { title: "Tools", items: ["Git/GitHub", "Postman", "Chrome DevTools", "Vercel", "Render"] },
];

export const education = [
  {
    degree: "BCA — Bachelor of Computer Applications",
    school: "Vidya Vihar Institute of Technology (VVIT)",
    years: "2022 – 2025",
    score: "CGPA 8.67",
  },
  {
    degree: "Class XII (Science)",
    school: "Purnia College, Purnia",
    years: "2020 – 2022",
  },
];
