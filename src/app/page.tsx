import type { Metadata } from "next"

import { JsonLd } from "@/components/json-ld"
import { AboutSection } from "@/components/sections/about-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { HeroSection } from "@/components/sections/hero-section"
import { WorkSection } from "@/components/sections/work-section"
import { WritingSection } from "@/components/sections/writing-section"
import { SiteClosing } from "@/components/site-closing"
import { SiteHeader } from "@/components/site-header"
import { education, site } from "@/data/content"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const personLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: "Jyothi Kumar",
    url: site.url,
    image: `${site.url}/images/profile.jpeg`,
    jobTitle: site.title,
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: "InspireLabs" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    knowsAbout: ["Applied AI", "AI agents", "Agent harnesses", "Context engineering", "LLM evals", "RAG", "Voice AI", "MCP servers", "Claude Code skills"],
    sameAs: Object.values(site.social),
  },
}

export default function Home() {
  return (
    <>
      <JsonLd data={personLd} />
      <SiteHeader />
      <main>
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <ExperienceSection />
        <WritingSection />
      </main>
      <SiteClosing />
    </>
  )
}
