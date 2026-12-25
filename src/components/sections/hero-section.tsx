import Image from "next/image"
import Link from "next/link"

import { site } from "@/data/content"

export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <h1 className="h1">I build AI agents that finish the job.</h1>
        <div className="hero-text">
          <p className="lead">
            I&apos;m Jyothi Kumar, an applied AI engineer in Hyderabad, India. I lead a team of five building agents that
            take manual work off other teams.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={"mailto:" + site.email}>Email me</a>
            <a className="link" href={site.social.github} target="_blank" rel="me noreferrer">GitHub</a>
            <a className="link" href={site.social.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a>
            <Link className="link" href="/resume">Résumé</Link>
          </div>
        </div>
        <div className="frame hero-photo">
          <Image src="/images/profile.jpeg" alt="Jyothi Kumar Dummala" fill priority sizes="(max-width: 1023px) 100vw, 520px" />
        </div>
      </div>
    </section>
  )
}
