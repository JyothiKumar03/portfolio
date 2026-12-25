import Link from "next/link"

import { site } from "@/data/content"

export function SiteClosing() {
  return (
    <footer id="contact" className="closing">
      <div className="wrap">
        <div className="split">
          <p className="closing-name">Jyothi Kumar</p>
          <div>
            <h2 className="h2">Tell me about the work you want done.</h2>
            <p className="closing-line">I build agents, Claude Code skills and automations, remotely from Hyderabad.</p>
            <a className="btn closing-btn" href={"mailto:" + site.email}>Email me</a>
          </div>
        </div>

        <div className="closing-foot">
          <p>© {new Date().getFullYear()} Jyothi Kumar Dummala. Product names and logos are trademarks of their owners.</p>
          <nav aria-label="Footer">
            <Link href="/projects">Projects</Link>
            <Link href="/blog">Writing</Link>
            <Link href="/resume">Résumé</Link>
            <a href={site.social.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={site.social.twitter} target="_blank" rel="noreferrer">X</a>
            <a href="/llms.txt">llms.txt</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
