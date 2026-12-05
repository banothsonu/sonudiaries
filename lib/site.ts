// Central site configuration. Edit these values to personalise the site.

export const site = {
  name: "Sonu Diaries",
  author: "Sonu",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sonudiaries.com",
  tagline: "Building. Exploring. Creating.",
  description:
    "The personal website of Sonu — projects, journal entries, photography and Letters from Sonu, a newsletter about building, exploring and creating.",
  email: "hello@sonudiaries.com", // TODO: replace with your real email
  locale: "en_US",
  socials: [
    // TODO: replace with your real profiles
    { label: "GitHub", href: "https://github.com/banothsonu" },
    { label: "Instagram", href: "https://www.instagram.com/sonudiaries/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "X", href: "https://x.com/" },
  ],
  newsletter: {
    name: "Letters from Sonu",
    pitch:
      "An occasional letter on what I'm building, where I've been and what I'm learning. No noise, unsubscribe any time.",
  },
} as const;

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Journal", href: "/journal" },
  { label: "Photography", href: "/photography" },
  { label: "Library", href: "/library" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Contact", href: "/contact" },
] as const;
