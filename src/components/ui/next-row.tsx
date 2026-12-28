import { Row } from "./row"
import { Rows } from "./rows"
import { TextLink } from "./text-link"
import { Wrap } from "./wrap"

/** The way on from the end of a project or an essay. */
export const NextRow = ({ label, href, title }: { label: string; href: string; title: string }) => (
  <Wrap className="pb-section">
    <Rows><Row title={label} as="h2"><TextLink href={href}>{title}</TextLink></Row></Rows>
  </Wrap>
)
