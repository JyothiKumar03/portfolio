import type { Metadata } from "next"

import { BulletList } from "@/components/ui/bullet-list"
import { buttonStyle } from "@/components/ui/button"
import { PageHead } from "@/components/ui/page-head"
import { PageShell } from "@/components/ui/page-shell"
import { Row } from "@/components/ui/row"
import { Rows } from "@/components/ui/rows"
import { Scene } from "@/components/ui/scene"
import { SmartLink } from "@/components/ui/smart-link"
import { ToolList } from "@/components/ui/tool-list"
import { Wrap } from "@/components/ui/wrap"
import { education, experience, site } from "@/data/content"
import { ENV } from "@/lib/env"

export const metadata: Metadata = {
  alternates: { canonical: "/resume" },
  title: "Résumé, Jyothi Kumar Dummala, Applied AI Engineer",
  description: "Résumé of Jyothi Kumar Dummala, an applied AI engineer in Hyderabad, India.",
}

const PdfButton = () => <SmartLink href={ENV.NEXT_PUBLIC_RESUME_DRIVE_URL} className={buttonStyle()}>Open the PDF</SmartLink>

const ResumePage = () => (
  <PageShell>
    <PageHead title="Résumé" picture={<Scene name="plant" priority />}>
      <p className="mb-6">{site.name}, applied AI engineer in {site.location}.</p>
      <PdfButton />
    </PageHead>
    <Wrap className="pb-section">
      <Rows>
        {experience.map((job) => (
          <Row key={job.company} as="h2" title={job.company} meta={<>{job.role}<br />{job.dates}</>}><BulletList items={job.points} /></Row>
        ))}
        <Row as="h2" title={education.school} meta={education.dates}><p>{education.degree}. GPA {education.gpa}.</p></Row>
        <Row as="h2" title="Tools"><ToolList /></Row>
      </Rows>
    </Wrap>
  </PageShell>
)

export default ResumePage
