import { site } from "./content"

export const MAILTO = `mailto:${site.email}`

export const NAV_LINKS = [
  { href: "/#work", label: "Projects", under: "/projects" },
  { href: "/#about", label: "About" },
  { href: "/#writing", label: "Writing", under: "/blog" },
  { href: "/resume", label: "Résumé", under: "/resume" },
]

/** The nav link whose pages include this path. */
export const isCurrent = ({ under }: { under?: string }, path: string) => under !== undefined && path.startsWith(under)

export const PROFILE_LINKS = [
  { href: site.social.github, label: "GitHub" },
  { href: site.social.linkedin, label: "LinkedIn" },
]

export const FOOTER_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/resume", label: "Résumé" },
  ...PROFILE_LINKS,
  { href: site.social.twitter, label: "X" },
]
