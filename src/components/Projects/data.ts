export type Project = {
  name: string
  description: string
  tech: string[]
  github?: string
  live?: string
  wip?: boolean
}

export const projects: Project[] = [
  {
    name: "WizytówkaWeb",
    description: "This portfolio site. Dark-themed, animation-heavy business card built with React 19 and a custom canvas comet flight system.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Canvas API"],
    github: "https://github.com/TheLis3k/WebFrontEndShowcase",
  },
  {
    name: "Evenciki",
    description: "Event-planning platform (no longer online) built with university friends in one month. Users could create an event, share a link and collect attendee responses. It was mobile-first and bilingual (PL/EN).",
    tech: ["SvelteKit 5", "NestJS", "Drizzle ORM", "PostgreSQL", "TanStack Query", "Tailwind CSS", "Bun"],
  },
  {
    name: "Restaurant Admin",
    description: "Full-stack restaurant management system with a public reservation/menu site and a role-based admin panel. Features JWT auth with rotating refresh tokens and invitation-based onboarding.",
    tech: ["React", "TypeScript", "Spring Boot", "PostgreSQL", "TanStack Query", "Zustand", "Docker"],
    github: "https://github.com/TheLis3k/RestaurantAdmin",
  },
  {
    name: "How Much Is My Hot Wheels",
    description: "Spring Boot REST API that values die-cast cars from eBay, OLX and Vinted listings, scraped one after another. The car catalogue comes from the Hot Wheels Fandom Wiki.",
    tech: ["Java 21", "Spring Boot", "MongoDB", "JSoup", "Playwright", "Docker"],
    github: "https://github.com/TheLis3k/how-much-is-my-hot-wheels",
  },
  {
    name: "Money Planner",
    description: "Envelope-budgeting app: split your income into categories up front, then track what is planned, spent and left. Can sync an encrypted copy of the data to GitHub.",
    tech: ["Flutter", "Dart", "SQLite"],
    github: "https://github.com/TheLis3k/MoneyPlaner",
  },
  {
    name: "CreativeShape",
    description: "NFC-keychain start-up co-founded with a friend. I own everything online: a landing page with a drag-to-rotate 3D keychain viewer, SEO, per-card meta tags and a card-management CMS.",
    tech: ["React", "Svelte", "Drizzle", "Tailwind CSS", "Vercel"],
    live: "https://creativeshape.pl",
  },
]
