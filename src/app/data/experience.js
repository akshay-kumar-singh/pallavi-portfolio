export const experiences = [
  {
    id: "inversa",
    tab: "Inversa Technosoft",
    position: "Software Engineer",
    company: "Inversa Technosoft",
    context: "IT services · fintech, e-commerce and e-learning clients",
    duration: "Apr 2026 – Present",
    type: "Full-time",
    highlights: [
      "Develop and ship production React.js and Next.js frontends for client platforms in fintech, e-commerce, and e-learning.",
      "Improved initial page load time by 40% through route-level code splitting, lazy-loaded images, and paginated listing pages.",
      "Cut duplicate API requests by 35% by managing server state with TanStack React Query — shared query keys and caching.",
      "Reduced search API calls by 60% with a reusable debounce hook on search boxes and filters across listing pages.",
      "Built server-rendered product pages in Next.js for an e-commerce store, plus bill-payment screens for a fintech platform.",
      "Built mobile-first, responsive Tailwind CSS layouts — listing grids, detail pages, and forms — for phone, tablet, and desktop.",
    ],
    stack: ["React.js", "Next.js", "JavaScript (ES6+)", "Tailwind CSS", "TanStack React Query", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    id: "paywize",
    tab: "Paywize",
    position: "Software Engineer Intern",
    company: "Paywize",
    context: "Fintech · payments platform",
    duration: "Oct 2025 – Jan 2026",
    type: "Internship",
    highlights: [
      "Built production React frontends for a fintech payments platform — Collections, Connected Banking, and Payouts modules — with role-based admin and merchant portals.",
      "Improved report page load time by 30% by lazy-loading report routes and memoizing large tables with useMemo and React.memo.",
      "Built a shared React component library — data tables, filters, date pickers, drawers, modals, action menus, and status badges — reused across modules for a consistent UI.",
      "Built audit-log and activity-log screens with debounced search, filters, and server-side pagination for large logs.",
      "Built the reporting UI — filterable dashboards with Chart.js charts and PDF/Excel export for bank, ledger, and GST statements.",
    ],
    stack: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Redux", "TanStack React Query", "Chart.js", "REST APIs"],
  },
];

/* The results behind the numbers, written so each one is easy to explain in an interview. */
export const impact = [
  {
    value: "40%",
    label: "Faster initial page load",
    where: "Inversa",
    how: "Route-level code splitting so each page ships only its own code, plus lazy-loaded images and paginated listings.",
  },
  {
    value: "35%",
    label: "Fewer duplicate API requests",
    where: "Inversa",
    how: "Server state moved to TanStack React Query with shared query keys, so screens reuse cached data.",
  },
  {
    value: "60%",
    label: "Fewer search API calls",
    where: "Inversa",
    how: "A reusable debounce hook waits for the user to stop typing before it calls the search API.",
  },
  {
    value: "30%",
    label: "Faster report pages",
    where: "Paywize",
    how: "Report routes lazy-loaded and large tables memoized with useMemo and React.memo.",
  },
];
