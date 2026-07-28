export const APP_NAME = "Ascent Companion"

export const APP_DESCRIPTION =
  "An AI-powered career companion helping women in tech navigate chronic illness, leadership, and career growth."

export const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  dashboard: "/dashboard",
  authCallback: "/auth/callback",
} as const

export const AUTH_ROUTES = [ROUTES.login, ROUTES.signup] as const

export const PROTECTED_ROUTE_PREFIXES = [
  "/dashboard",
  "/career",
  "/healthcare",
  "/learning",
  "/community",
  "/library",
  "/account",
  "/build-with-ascent",
  "/ask",
] as const

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

export function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some((route) => pathname === route)
}

export const HOME_SECTIONS = {
  about: "about",
  features: "features",
  resources: "resources",
} as const

export const MARKETING_NAV_LINKS = [
  { href: `#${HOME_SECTIONS.about}`, label: "About" },
  { href: `#${HOME_SECTIONS.features}`, label: "Features" },
  { href: `#${HOME_SECTIONS.resources}`, label: "Resources" },
] as const

export const FOOTER_LINKS = {
  product: [
    { href: `#${HOME_SECTIONS.features}`, label: "Features" },
    { href: `#${HOME_SECTIONS.resources}`, label: "Resources" },
    { href: ROUTES.signup, label: "Get Started" },
  ],
  company: [
    { href: `#${HOME_SECTIONS.about}`, label: "About Ascent" },
    { href: ROUTES.login, label: "Sign In" },
  ],
} as const

export const HOMEPAGE_FEATURES = [
  {
    id: "ai-career-coach",
    title: "AI Career Coach",
    description:
      "Receive personalized guidance on promotions, role changes, and career decisions—grounded in the realities of working in tech while managing your health and energy.",
    icon: "MessageSquare",
  },
  {
    id: "resume-review",
    title: "Resume Review",
    description:
      "Get constructive feedback on your resume, including how to frame career gaps, highlight remote work, and present your experience with clarity and confidence.",
    icon: "FileText",
  },
  {
    id: "interview-preparation",
    title: "Interview Preparation",
    description:
      "Practice responses, prepare for technical and behavioral questions, and develop strategies for interviews that respect your pacing and scheduling needs.",
    icon: "Mic",
  },
  {
    id: "workplace-conversations",
    title: "Workplace Conversations",
    description:
      "Build language and frameworks for accommodation requests, boundary-setting, and advocacy—so you can navigate workplace conversations with preparation, not pressure.",
    icon: "MessagesSquare",
  },
  {
    id: "resource-library",
    title: "Resource Library",
    description:
      "Access curated guides on disability rights, flexible work arrangements, return-to-work planning, and leadership—organized for quick reference when you need it.",
    icon: "BookOpen",
  },
  {
    id: "personalized-dashboard",
    title: "Personalized Dashboard",
    description:
      "Keep coaching conversations, saved resources, and next steps in one calm workspace designed to reduce clutter and help you focus on what matters.",
    icon: "LayoutDashboard",
  },
] as const

export const PROBLEM_POINTS = [
  {
    title: "Career growth on uneven ground",
    description:
      "Promotions, job searches, and skill-building rarely pause when life gets complicated. Standard career tools assume uninterrupted availability and linear progress.",
  },
  {
    title: "Workplace advocacy without a map",
    description:
      "Requesting accommodations, setting boundaries, and navigating disclosure decisions require preparation most general career platforms never address.",
  },
  {
    title: "Burnout and recovery cycles",
    description:
      "Sustainable pacing is essential, yet performance culture often rewards overextension. Recovering from burnout while staying competitive feels like an impossible balance.",
  },
  {
    title: "Caregiving and competing priorities",
    description:
      "Many women in tech carry caregiving responsibilities alongside demanding roles. Finding time and energy for career development becomes a constant negotiation.",
  },
  {
    title: "Chronic illness and invisible limits",
    description:
      "Flare-ups, medical appointments, and unpredictable energy levels shape every career decision—often without visible support from the tools meant to help you grow.",
  },
] as const
