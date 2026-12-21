// Project data. Every fact here comes from the project's README, code or live demo.
// categories: "ai" | "fullstack" | "frontend"

export const categories = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & GenAI" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
];

export const categoryLabels = {
  ai: "AI & GenAI",
  fullstack: "Full Stack",
  frontend: "Frontend",
};

export const projects = [
  {
    slug: "inboxiq",
    title: "InboxIQ",
    tagline: "AI triage for a job-search inbox",
    categories: ["ai", "fullstack"],
    featured: true,
    year: "2026",
    image: "/projects/inboxiq.webp",
    imageSize: [960, 720],
    imageAlt:
      "InboxIQ dashboard showing made-up job-search emails grouped by priority, with a draft reply",
    problem:
      "A job-search inbox buries the emails that matter (an interview slot, a coding test that expires on Sunday) under auto-replies and job alerts.",
    built: [
      "Turns each email into validated JSON: category, priority, deadline, summary, action items and a draft reply",
      "Priority-sorted React dashboard that doubles as a job tracker (To do / Done, snooze, shortcuts, dark mode)",
      "Bulk mode with a small worker pool that reads Groq's rate-limit headers and waits before a call would be refused",
      "Read-only Gmail import that only runs with a local model and local database, so real emails never leave the PC",
    ],
    highlight:
      "Making model output trustworthy: the JSON Schema is generated from Zod, every answer is re-checked with Zod, and broken answers are retried with feedback, so invalid data never reaches the UI.",
    result:
      "Built a 20-email labelled eval set and compared 4 prompt versions: prompt v4 lifted a local 3B model from 11/20 to 14/20 fully correct. GitHub Actions runs 128 tests on every push, plus an eval quality gate for prompt changes.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Zod", "OpenAI SDK", "Groq", "Ollama", "Vitest", "GitHub Actions"],
    live: "https://inboxiq-beta.vercel.app",
    github: "https://github.com/Swastik99-git/inboxiq",
    note: "The live demo uses made-up emails only.",
  },
  {
    slug: "pocket-assistant",
    title: "Pocket Assistant",
    tagline: "Streaming AI chat with memory and a cost meter",
    categories: ["ai", "fullstack"],
    featured: true,
    year: "2026",
    image: "/projects/pocket-assistant.webp",
    imageSize: [960, 570],
    imageAlt:
      "Pocket Assistant chat in Tutor mode explaining recursion, with the token and cost meter at the top",
    problem:
      "Most AI chat apps hide what each answer costs and how the model 'remembers'. I built that core myself, without a framework, to understand every step of the request.",
    built: [
      "Replies stream word by word over Server-Sent Events, with Markdown, Stop and Regenerate",
      "Conversations saved in MongoDB, with history trimmed to fit the model's context window",
      "Four personas (Assistant, Tutor, Code Reviewer, Interview Coach) and a model picker",
      "Provider-agnostic LLM layer: local Llama 3.2 via Ollama or Groq cloud models, switched by config only",
    ],
    highlight:
      "Tokens and cost tracked per reply, per chat and on a usage dashboard, with Zod input validation, rate limits, CORS and Helmet protecting the API.",
    result:
      "30 automated tests (Vitest + Supertest) using a fake LLM, so they are fast, free and repeatable. Deployed on Vercel, Render and MongoDB Atlas for ₹0.",
    tags: ["React", "Node.js", "Express", "MongoDB", "SSE", "Zod", "Vitest", "Groq", "Ollama"],
    live: "https://pocket-assistant1.vercel.app",
    github: "https://github.com/Swastik99-git/pocket-assistant",
    note: "Free server sleeps when idle: the first message can take up to a minute.",
  },
  {
    slug: "chatty",
    title: "Chatty",
    tagline: "Real-time chat application (MERN)",
    categories: ["fullstack"],
    featured: true,
    year: "2025",
    image: "/projects/chatty.webp",
    imageSize: [960, 456],
    imageAlt: "Chatty chat interface with a contact list and a conversation",
    problem:
      "One-to-one messaging that feels instant: see who is online, send text and images, and keep every account secure.",
    built: [
      "Real-time messaging and online/offline status with Socket.IO",
      "Image sharing and profile photos stored on Cloudinary",
      "JWT in httpOnly cookies, bcrypt-hashed passwords and protected routes",
      "React + Zustand frontend with Tailwind CSS and DaisyUI themes",
    ],
    highlight:
      "Combines a REST API (auth, messages, uploads) with Socket.IO events, so a message is saved through the API and pushed live to the receiver.",
    result: "Deployed on Render as a single full-stack app.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "Cloudinary", "Zustand"],
    live: "https://fullstack-chat-app-3-vm02.onrender.com",
    github: "https://github.com/Swastik99-git/fullstack-chat-app",
    note: "Hosted on Render's free tier: the first load can take about a minute.",
  },
  {
    slug: "village-cricket",
    title: "Village Cricket",
    tagline: "Match and player management for a local cricket club",
    categories: ["fullstack"],
    featured: true,
    year: "2026",
    image: "/projects/village-cricket.webp",
    imageSize: [960, 600],
    imageAlt: "Village Cricket home screen with upcoming matches",
    problem:
      "Village cricket clubs track matches, players and stats on paper and in WhatsApp groups. I built this for a local club so players can check everything from their phones.",
    built: [
      "Email/password auth, profile setup and player photos (Supabase Storage)",
      "Matches, match details, leaderboard, top performers and player statistics",
      "Announcements with search and category filters",
      "Admin panel to manage matches and announcements",
    ],
    highlight:
      "Admin and player permissions are enforced inside PostgreSQL with Row Level Security policies on a 5-table schema, not just by hiding buttons in the UI.",
    result:
      "Mobile-first TypeScript app deployed on Vercel, using TanStack React Query for data fetching and caching.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Row Level Security", "TanStack Query", "Tailwind CSS"],
    live: "https://village-cricket-pink.vercel.app/",
    github: "https://github.com/Swastik99-git/village-cricket",
  },
  {
    slug: "findyourplace",
    title: "FindYourPlace",
    tagline: "Discover, save and share favourite places",
    categories: ["fullstack"],
    year: "2026",
    image: "/projects/findyourplace.webp",
    imageSize: [960, 460],
    imageAlt: "FindYourPlace sign-in screen",
    description:
      "Travel discovery platform: browse community places, add, edit and delete your own, and save favourites. Supabase Auth and PostgreSQL with Row Level Security so only owners can edit their places. The map is a demo preview.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Leaflet", "Framer Motion"],
    live: "https://place-explorerr.vercel.app/",
    github: "https://github.com/Swastik99-git/place-explorerr",
  },
  {
    slug: "cinesearch",
    title: "CineSearch",
    tagline: "Movie discovery on the TMDB API",
    categories: ["frontend"],
    year: "2026",
    image: "/projects/cinesearch.webp",
    imageSize: [960, 474],
    imageAlt: "CineSearch search results grid of movie posters",
    description:
      "Debounced search, trending movies, detail pages with cast, trailers and similar titles, skeleton loading states and custom React hooks for data fetching.",
    tags: ["React", "React Router", "TMDB API", "Tailwind CSS", "Vite"],
    live: "https://cinesearch-mu.vercel.app/",
    github: "https://github.com/Swastik99-git/cinesearch",
  },
  {
    slug: "marvel-verse",
    title: "Marvel Verse",
    tagline: "Cinematic Marvel-inspired fan site",
    categories: ["frontend"],
    year: "2026",
    image: "/projects/marvel-verse.webp",
    imageSize: [960, 455],
    imageAlt: "Marvel Verse hero section",
    description:
      "Heroes, villains, movies and a timeline, with character power stats and smooth animations built with GSAP and Framer Motion.",
    tags: ["React", "TypeScript", "GSAP", "Framer Motion", "Tailwind CSS"],
    live: "https://marvel-verse-orpin.vercel.app/",
    github: "https://github.com/Swastik99-git/marvel-verse",
  },
  {
    slug: "vanta-motorcycles",
    title: "VANTA Motorcycles",
    tagline: "Cafe-racer brand landing page",
    categories: ["frontend"],
    year: "2026",
    description:
      "Cinematic landing page concept for a custom motorcycle brand: full-width imagery, editorial layout, bold typography and smooth animations.",
    tags: ["React", "TypeScript", "Vite"],
    live: "https://cafe-racer-self.vercel.app",
    github: "https://github.com/Swastik99-git/cafe-racer",
  },
];
