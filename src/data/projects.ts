export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  status: string;
  featured?: boolean;
  theme?: "tended" | "pushpull";
  stack: string[];
  links: { label: string; href: string }[];
  facts?: { value: string; label: string }[];
  shots?: Shot[];
  shotKind?: "browser" | "phone";
  shotNote?: string;
  sections: { heading: string; items: string[] }[];
};

const phone = (n: string, alt: string, caption: string): Shot => ({
  src: `/work/pushpull/v1-10/${n}.webp`,
  alt,
  caption,
  width: 720,
  height: 1565,
});

export const projects: Project[] = [
  {
    slug: "tended",
    title: "Tended",
    summary:
      "A web platform for independent eye care practices. Tended redesigns a practice's website, then runs it: every change goes through a preview the practice approves before it goes live.",
    role: "Founder and lead engineer",
    timeline: "Oct 2026 – Now",
    status: "Live at hellotended.com since October 30, 2026.",
    featured: true,
    theme: "tended",
    stack: [
      "TanStack Start",
      "React 19",
      "Cloudflare Workers",
      "D1 + Drizzle",
      "R2",
      "Stripe",
      "WebAuthn passkeys",
      "MCP",
      "Playwright + axe",
    ],
    links: [{ label: "hellotended.com", href: "https://hellotended.com" }],
    facts: [
      { value: "9.7 s → 1.2 s", label: "median mobile LCP on a live client migration" },
      { value: "98–100", label: "Lighthouse scores after migration" },
      { value: "165 / 165", label: "existing URLs preserved" },
    ],
    shotKind: "browser",
    shotNote:
      "Dashboard screens show a fictional sample practice with seeded data.",
    shots: [
      {
        src: "/work/tended/dashboard-overview.webp",
        alt: "Tended dashboard overview: visitor actions for the last 30 days, quick change shortcuts, requests in progress and recent activity.",
        caption: "The practice's dashboard: what the site did this month, and one-tap changes.",
        width: 1600,
        height: 1424,
      },
      {
        src: "/work/tended/request-review.webp",
        alt: "A change request in the preview-ready state, with a stepper from submitted to live and an approve button.",
        caption: "A change request waiting on the practice. Nothing ships without their approval.",
        width: 1600,
        height: 1619,
      },
      {
        src: "/work/tended/request-live.webp",
        alt: "The same change request after publishing, every step complete and marked live.",
        caption: "The same request after a person publishes it.",
        width: 1600,
        height: 1459,
      },
    ],
    sections: [
      {
        heading: "Why it exists",
        items: [
          "Independent optometry practices tend to rent their website from an agency platform or patch it together in a DIY builder. Either way the site is slow, hard to change, and not really theirs.",
          "Tended rebuilds the site on the same addresses, hands the practice ownership of its domain and content, and takes over SEO and every later change.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "One Cloudflare Worker serving four surfaces: the marketing site, the practice dashboard, a team admin, and signed preview links that expire after seven days.",
          "A change-request state machine where only the practice approves and only a person publishes. Custom requests are built by a sandboxed Claude agent that opens a pull request and can never merge.",
          "Quick edits stored as validated patches to one section, re-applied to live content at publish time, so two people editing different sections never overwrite each other.",
          "A live preview where the practice's real site redraws the draft through a postMessage bridge that only accepts the dashboard's origin.",
          "An admin MCP server so I can run the business from an AI assistant: review queues, publishing, leads and SEO as tools with staff tokens.",
          "Magic-link and passkey sign-in, Stripe billing, scheduled speed and SEO checks, and a per-practice repository generated from a shared, checksummed starter kit.",
        ],
      },
      {
        heading: "How it is tested",
        items: [
          "End-to-end Playwright runs with axe checks against WCAG 2.1 AA, plus unit tests in Vitest.",
          "Speed numbers come from the median of three lab runs, because a single run of the same page varied from 2.0 to 4.1 seconds.",
          "A signed commit status gates merges, so the end-to-end suite can run locally without burning CI minutes.",
        ],
      },
      {
        heading: "Results",
        items: [
          "First live migration: median mobile LCP went from 9.7 s to 1.2 s, about 8× faster, with Lighthouse scores of 98–100.",
          "All 165 of the practice's existing URLs were preserved through the move.",
        ],
      },
    ],
  },
  {
    slug: "pushpull",
    title: "Push / Pull",
    summary:
      "A strength-training tracker for iPhone. It plans your next workout, logs sets as you lift, suggests when to add weight, and lets you train alongside friends.",
    role: "Founder and lead engineer",
    timeline: "Nov 2025 – Now",
    status: "Live on the App Store, with subscriptions through Apple In-App Purchase.",
    featured: true,
    theme: "pushpull",
    stack: [
      "React Native",
      "Expo",
      "Express.js",
      "PostgreSQL",
      "Next.js",
      "Auth0",
      "StoreKit",
      "OpenAI API",
    ],
    links: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/push-pull-gym-tracker/id6755740946",
      },
      { label: "push-pull.app", href: "https://push-pull.app" },
    ],
    facts: [
      { value: "1,770+", label: "production accounts" },
      { value: "3,480+", label: "workouts logged" },
    ],
    shotKind: "phone",
    shotNote: "Screens captured in the simulator from a seeded demo account.",
    shots: [
      phone("01-up-next", "Up Next screen suggesting Push Day with a smart exercise swap.", "Up Next picks the workout and offers a smarter swap."),
      phone("02-progression", "Live workout with a Next target card suggesting a move from 185 to 190 lb on bench press.", "Progression suggestions, only when the evidence is strong."),
      phone("03-log-set", "Live workout screen with the first set logged and a rest timer counting down to the next set.", "Live logging, with a rest timer that shows the next set."),
      phone("04-recovery", "Muscle readiness body map with recovering muscle groups highlighted.", "Muscle readiness, front and back."),
      phone("05-trends", "Trends screen showing 743k strength volume and a weekly volume bar chart.", "Volume and training time over twelve weeks."),
      phone("06-history", "History calendar with completed workouts and a nine-week streak.", "History, streaks and the weekly goal."),
      phone("07-social", "Social feed showing a friend working out live and a recent session.", "Friends and squads, live."),
    ],
    sections: [
      {
        heading: "Why it exists",
        items: [
          "Most trackers are either a blank notebook or a rigid program. I wanted one that knows what I should lift next, keeps out of the way mid-set, and makes training with friends visible.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "The whole product, solo: the React Native app, the Express and PostgreSQL API, and the Next.js marketing site.",
          "Live workout tracking with rest timers, a plate calculator, exercise swaps, a Live Activity, home-screen widgets and an Apple Watch app.",
          "AI workout generation, with idempotency keys so a retried request is never billed twice.",
          "Deterministic double-progression rules that read top working weight, rep range and effort, decide in the lifter's own unit, and only suggest a change when the evidence supports it.",
          "Social features: friends, squads and a live activity feed.",
          "Import from Fitbod, Strong and Hevy. A 260-workout, 4,225-set history imports in about 0.2 seconds.",
          "Apple In-App Purchase subscriptions with automated StoreKit webhook lifecycle handling.",
        ],
      },
      {
        heading: "Where it stands",
        items: [
          "1,770+ production accounts and 3,480+ logged workouts.",
          "Shipping regularly, localized into six languages, with 250 passing server tests.",
        ],
      },
    ],
  },
  {
    slug: "ud-cis-bot",
    title: "UD CIS Discord Bot",
    summary:
      "The University of Delaware CIS department's Discord bot: class schedules, calendars and reminders for 4,000+ students.",
    role: "Maintainer",
    timeline: "Feb – May 2025",
    status: "Maintained for the department through spring 2025.",
    stack: ["Node.js", "MongoDB", "Discord.js", "Google OAuth"],
    links: [{ label: "GitHub", href: "https://github.com/CISC375/SageTeamX" }],
    facts: [{ value: "4,000+", label: "students and faculty connected" }],
    sections: [
      {
        heading: "The problem",
        items: [
          "Department announcements lived in email threads no one opened.",
          "Students wanted schedules and reminders in the place they already chat.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "Google OAuth so only CIS students and faculty can use commands.",
          "Cron jobs that sync official course data into channel feeds.",
          "Calendar export and on-demand reminders for exams, labs and advising.",
        ],
      },
      {
        heading: "The outcome",
        items: [
          "4,000+ students and faculty rely on the bot.",
          "The calendar feature cut follow-up questions in the department Slack by half.",
        ],
      },
    ],
  },
  {
    slug: "studyguider",
    title: "StudyGuider",
    summary:
      "A side project I built to study for exams. It turns lecture slides and PDFs into notes, flashcards and quizzes.",
    role: "Developer",
    timeline: "2025",
    status: "A personal study tool I used through school.",
    stack: ["Next.js", "NestJS", "PostgreSQL + Prisma", "OpenAI API", "MUI"],
    links: [
      { label: "Live demo", href: "https://study-guider-web-eta.vercel.app" },
    ],
    facts: [{ value: "200 → 1", label: "slides into one study pack" }],
    sections: [
      {
        heading: "The problem",
        items: [
          "I wanted a faster way to review long lecture decks and PDFs before exams.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "Uploads PDFs, chunks them, and streams summarized notes with references.",
          "Per-user libraries on Prisma and PostgreSQL so packs can be revisited.",
          "Usage dashboards that log token cost, latency and retries for every request.",
        ],
      },
      {
        heading: "The outcome",
        items: [
          "I used it to review course material and prepare for exams.",
          "Notes export as PDF or Markdown.",
        ],
      },
    ],
  },
  {
    slug: "starterhelpi",
    title: "StarterHelpi",
    summary:
      "A campus career quiz that pairs quick personality questions with AI-generated suggestions, built by a six-person team.",
    role: "Full-stack developer and Scrum Master",
    timeline: "2023",
    status: "Course project, demo still online.",
    stack: ["React", "TypeScript", "OpenAI API", "Supabase", "Tailwind"],
    links: [
      { label: "Demo", href: "https://bzlatin.github.io/starter_helpi/#/home" },
      { label: "GitHub", href: "https://github.com/bzlatin/starter_helpi" },
    ],
    facts: [{ value: "6", label: "people shipping every week" }],
    sections: [
      {
        heading: "The problem",
        items: [
          "Freshmen needed direction on internships and clubs.",
          "Our team needed a consistent sprint rhythm to keep momentum.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "A quiz engine that captures interests and routes to AI-personalized feeds.",
          "Prompt templates with logging so we could review outputs with mentors.",
          "Admin tools that let non-engineers adjust question weights without a redeploy.",
        ],
      },
      {
        heading: "The outcome",
        items: [
          "The six of us shipped weekly and demoed working features every Friday.",
          "Students got next-step suggestions with reasons attached.",
        ],
      },
    ],
  },
  {
    slug: "foodhunt",
    title: "FoodHunt",
    summary: "A swipe-to-vote restaurant picker for friend groups.",
    role: "Full-stack developer",
    timeline: "2023 – 2024",
    status: "Personal project.",
    stack: ["React", "Express", "MongoDB", "JWT", "Yelp API"],
    links: [],
    facts: [{ value: "< 2 min", label: "from group chat to dinner plans" }],
    sections: [
      {
        heading: "The problem",
        items: [
          "Picking a restaurant in a group chat took forever and no one wanted to decide.",
          "Votes needed to sync in real time without over-building infrastructure.",
        ],
      },
      {
        heading: "What I built",
        items: [
          "A swipe interface where each friend votes on nearby spots.",
          "JWT-secured sessions so only invited friends can join a round.",
          "Yelp API integration that normalizes menus, price tiers and hours.",
        ],
      },
      {
        heading: "The outcome",
        items: [
          "Groups decide in under two minutes, with a top choice and backups.",
          "50+ personalized recommendations per session, with photos and links.",
        ],
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug)!;
