import type { Metadata } from "next"

import { JsonLd } from "@/components/json-ld"
import { AboutSection } from "@/components/sections/about-section"
import { HeroSection } from "@/components/sections/hero-section"
import { WorkSection } from "@/components/sections/work-section"
import { WritingSection } from "@/components/sections/writing-section"
import { PageShell } from "@/components/ui/page-shell"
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

const Home = () => (
  <PageShell>
    <JsonLd data={personLd} />
    <HeroSection />
    <WorkSection />
    <AboutSection />
    <WritingSection />
  </PageShell>
)

export default Home
