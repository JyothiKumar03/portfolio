import type { MetadataRoute } from "next"

import { postSlugs, projectSlugs, site } from "@/data/content"

const sitemap = (): MetadataRoute.Sitemap => {
  const paths = [
    "",
    "/projects",
    "/blog",
    "/resume",
    ...projectSlugs.map((slug) => `/projects/${slug}`),
    ...postSlugs.map((slug) => `/blog/${slug}`),
  ]

  return paths.map((path) => ({ url: `${site.url}${path}` }))
}

export default sitemap
