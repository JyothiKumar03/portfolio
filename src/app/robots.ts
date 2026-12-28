import type { MetadataRoute } from "next"

import { site } from "@/data/content"

const robots = (): MetadataRoute.Robots => {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  }
}

export default robots
