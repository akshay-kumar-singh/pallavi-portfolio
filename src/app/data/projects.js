/* Each project reads as a short case study: why it exists, then what was built.
   links.live and links.source stay hidden until they are filled in. */

export const projects = [
  {
    id: "dsa-forge",
    title: "DSA Forge",
    kicker: "AI-powered interview prep",
    problem:
      "Interview prep usually means reading solutions. DSA Forge coaches with hints instead, so you still solve the problem yourself.",
    description:
      "A full interview-prep platform: a 26-week daily plan for DSA, system design, and behavioural rounds, an AI coach that never hands over the solution, an in-browser code editor, and AI mock interviews with a scored debrief.",
    highlights: [
      "AI coach powered by Gemini or Mistral that gives hints, never the solution code — replies stream into the chat word by word.",
      "AI mock interviews for coding, system design, and behavioural rounds, each scored from 1.0 to 4.0 with a written debrief.",
      "Monaco code editor that runs JavaScript in the browser and Python, Java, and C++ through the Judge0 API.",
      "Excalidraw whiteboard for design rounds, lazy-loaded with next/dynamic so it only downloads when opened.",
      "Two-step debounced saving — localStorage after 1 second, MongoDB after 6 seconds — and the API blocks empty saves, so a fresh browser never wipes saved progress.",
    ],
    stack: ["Next.js", "TypeScript", "React", "MongoDB", "Mongoose", "Gemini", "Mistral", "Monaco Editor", "Excalidraw", "Judge0", "Tailwind CSS"],
    links: {
      live: "", // TODO: deployed demo link
      source: "", // TODO: GitHub repository link
    },
  },
  {
    id: "github-dashboard",
    title: "GitHub Activity Dashboard",
    kicker: "Webhook-driven analytics · MERN",
    problem:
      "GitHub's profile page shows activity, but not trends. This dashboard turns every push into numbers you can track over time.",
    description:
      "A MERN dashboard for commits, pull requests, streaks, top repositories, and activity trends — updated by GitHub webhooks as events happen, instead of polling the GitHub API.",
    highlights: [
      "An Express webhook endpoint receives push and pull-request events the moment GitHub sends them.",
      "For each push, commit details are pulled from the GitHub REST API to count lines changed; repeat deliveries within 10 seconds are skipped, and events are stored in MongoDB.",
      "Chart.js activity trends, top repositories, and current and longest contribution streaks calculated from the stored activity.",
      "A filterable event feed with debounced search, server-side pagination, and skeleton loaders.",
    ],
    stack: ["React.js", "Chart.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "GitHub Webhooks", "GitHub REST API"],
    links: {
      live: "", // TODO: deployed demo link
      source: "", // TODO: GitHub repository link
    },
  },
];
