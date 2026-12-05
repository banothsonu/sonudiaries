// Central site configuration. Edit these values to personalise the site.

export const site = {
  name: "Sonu Diaries",
  author: "Sonu Banoth",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sonudiaries.com",
  tagline: "Building. Exploring. Creating.",
  description:
    "Sonu Banoth: data engineer turning product manager in Hyderabad. Product case studies, AI, journal, photography and Letters from Sonu.",
  email: "hello@sonudiaries.com", // TODO: replace with your real email
  locale: "en_US",
  socials: [
    { label: "GitHub", href: "https://github.com/banothsonu" },
    { label: "Instagram", href: "https://www.instagram.com/sonudiaries/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/banothsonu" },
    { label: "X", href: "https://x.com/sonudiaries" },
    { label: "Substack", href: "https://substack.com/@sonudiaries" },
  ],
  // Travel store: follower deals, trip planning and activities.
  travelStore: "https://getsetyo.com/p/sonudiaries",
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
  { label: "Travel", href: "/travel" },
  { label: "Library", href: "/library" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Contact", href: "/contact" },
] as const;
