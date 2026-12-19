/**
 * All of the site's content lives in this file.
 * Edit the values below; the page updates automatically.
 */

export type SocialLink = {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'mail'
}

export type Experience = {
  company: string
  role: string
  start: string
  end: string
  location?: string
  summary: string
  highlights: string[]
  skills: string[]
}

export type Project = {
  name: string
  description: string
  highlights?: string[]
  skills: string[]
  repoUrl?: string
  liveUrl?: string
}

export type Education = {
  school: string
  degree: string
  start: string
  end: string
  details?: string[]
}

export type SkillGroup = {
  label: string
  items: string[]
}

export const profile = {
  name: 'Ricardo Ruiz',
  initials: 'RR',
  title: 'Full-Stack Developer',
  location: 'Mt. Pleasant, UT',
  /** Short line under your name in the hero. */
  tagline: 'I build reliable web applications end to end, from the database and API to the interface, and enjoy turning messy problems into simple, working software.',
  /** A few sentences for the About section. */
  about: [
    'I am a full-stack software engineer who loves solving puzzles in cool and unique ways.',
    'Right now I am looking for entry-level roles where I can learn from a strong team and contribute from day one.',
  ],
  /** Put your photo in frontend/public (e.g. /headshot.jpg). Leave empty to show your initials. */
  photoUrl: '/headshot.jpg',
  /** Put your resume PDF in frontend/public with this exact file name. */
  resumeUrl: '/resume.pdf',
  email: 'rworkstech2003@gmail.com',
  openToWork: false,
  socials: [
    { label: 'GitHub', href: 'https://github.com/rworkstech', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ricardo-ruiz-34386b385/', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:rworkstech2003@gmail.com', icon: 'mail' },
  ] satisfies SocialLink[],
}

export const experience: Experience[] = [
  {
    company: 'Ryas Creation',
    role: 'Freelance Web Developer',
    start: 'May 2026',
    end: 'Present',
    location: 'Mt. Pleasant, UT',
    summary:
      'Building the first website for Ryas Creation, a family-owned custom printing and personalized gifts business run from home, so customers can browse products, order and pay online.',
    highlights: [
      'Designed the site from scratch around the brand’s logo colors, with real product photos, a responsive layout and a mobile menu.',
      'Built product pages with photo galleries, size and color pickers that swap in the matching photo, and per-variant pricing, plus email quotes for fully custom designs.',
      'Added a shopping bag that persists across visits and Stripe Checkout through a Netlify serverless function that re-prices every item from the catalog on the server, so prices can’t be changed in the browser.',
    ],
    skills: ['React', 'TypeScript', 'Vite', 'CSS', 'Stripe', 'Netlify Functions'],
  },
  {
    company: 'Snow College',
    role: 'Software Engineer (Paid Capstone)',
    start: 'Aug 2026',
    end: 'Dec 2026',
    summary:
      'Built the Advancement & Tenure portal, which replaces Snow College’s manual faculty advancement and tenure review with one web app used by faculty, review teams and administrators.',
    highlights: [
      'Gathered requirements directly from college administration and turned the review policy (deadlines, eligibility, access windows) into working features.',
      'Built role-based dashboards for faculty, FET teams, department chairs, deans and admins, with permissions enforced on every route and API.',
      'Added Snow account sign-in through OIDC, versioned letters and rebuttals with response deadlines, and an admin audit log with masquerade for support.',
      'Worked with campus IT on the production handoff: SSO setup, migration from mock data to live institutional data, and deployment.',
    ],
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Tailwind CSS', 'Docker', 'OIDC'],
  },
]

export const projects: Project[] = [
  {
    name: 'Advancement & Tenure',
    description:
      'Capstone project: a web app for Snow College that runs the faculty advancement and tenure review, from dossier submission through FET review, chair and dean letters, and upper-level approval.',
    highlights: [
      'Role-based dashboards for faculty, FET teams, department chairs, deans and admins, with permissions enforced on every route and API.',
      'Snow account sign-in through OIDC, versioned letters and rebuttals with response deadlines, and an admin audit log with masquerade for support.',
      'Containerized FastAPI and PostgreSQL backend, planned for production handoff to campus IT with live institutional data.',
    ],
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Tailwind CSS', 'Docker', 'OIDC'],
    repoUrl: 'https://github.com/rworkstech/Advancment-Tenure',
  },
  {
    name: 'Tron: Distributed Multiplayer Game',
    description:
      'Side project: a real-time multiplayer light-cycle game for 2 to 4 players that runs on a cluster of Elixir nodes. You can kill the server running a match and the game keeps going.',
    highlights: [
      'Server-authoritative tick loop with one Elixir process per game, streamed to a React canvas client over Phoenix Channels.',
      'Games and sessions run under Horde and replicate their state through DeltaCrdt, so a crashed node’s matches resume on a surviving node within seconds and players reconnect on their own.',
      'GitHub Actions CI runs format, compile, test and build checks, then deploys to an Azure VM.',
    ],
    skills: ['Elixir', 'Phoenix', 'OTP', 'React', 'TypeScript', 'JavaScript', 'Azure', 'GitHub Actions'],
    repoUrl: 'https://github.com/rworkstech/Tron',
    liveUrl: 'http://snow4620-claude.westus3.cloudapp.azure.com:8083/',
  },
  {
    name: 'Secure Message Board',
    description:
      'An end-to-end encrypted message board. All encryption, decryption and signing happens in the browser with the Web Crypto API, so the server stores only cipher text and public keys and cannot read a message even if it is compromised.',
    highlights: [
      'Passwordless accounts: the browser generates RSA-OAEP-3072 and ECDSA P-256 key pairs, keeps the private keys in a passphrase-encrypted key file, and logs in by signing a one-time server challenge.',
      'Signed direct messages with hybrid encryption (a fresh AES-256-GCM key per message, wrapped with the recipient’s RSA key), plus passphrase messages using PBKDF2 and AES-GCM.',
      'Hardened FastAPI and PostgreSQL backend: HttpOnly session cookies, a strict Content-Security-Policy, parameterized queries and a least-privilege database role, covered by 341 Vitest and pytest tests.',
    ],
    skills: ['React', 'JavaScript', 'Web Crypto API', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/rworkstech/Message-Board',
  },
]

export const education: Education[] = [
  {
    school: 'Snow College',
    degree: "Bachelor's Degree, Software Engineering",
    start: 'Jan 2023',
    end: 'Dec 2026',
    details: ['Capstone: Advancement & Tenure, a faculty review portal built for Snow College'],
  },
]

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'SQL'] },
  { label: 'Frameworks', items: ['React', 'FastAPI', 'Tailwind CSS', 'ASP.NET Core'] },
  { label: 'Tools', items: ['Git', 'Docker', 'PostgreSQL', 'Linux', 'CI/CD'] },
]
