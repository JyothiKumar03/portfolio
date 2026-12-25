export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="wrap split">
        <h2 className="h2">About me</h2>
        <div className="about">
          <p className="about-vision">
            I want AI to take the load off people: the repeated, manual work that fills a team&apos;s day.
          </p>
          <p>
            I start with the work itself. I talk to the people who do it, learn how their industry runs, and settle the
            real requirement before I choose an architecture.
          </p>
          <p>
            Then I test the options. On a long-running research agent I tried a swarm of agents first. It cost more and
            the answers were worse. I moved to a single agent that plans, builds and checks its own work, and asks a
            human when it needs one.
          </p>
          <p>
            I stay after launch for the tracing, the evals and the errors, and until the team is comfortable using what
            we built.
          </p>
        </div>
      </div>
    </section>
  )
}
