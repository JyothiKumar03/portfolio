import { education, experience } from "@/data/content"

const MAIN_JOBS = 2

const tools = [
  { title: "Agents and models", list: "Claude, Claude Code, Codex, OpenAI, Gemini, DeepSeek, MCP, LangChain, Vercel AI SDK, RAG, fine-tuning, context engineering" },
  { title: "Voice", list: "LiveKit, Deepgram, Twilio" },
  { title: "Code", list: "TypeScript, Python, Next.js, React, Node.js, FastAPI, Express, Java, C++" },
  { title: "Data and cloud", list: "PostgreSQL, MongoDB, MySQL, Redis, AWS, Bedrock, Google Cloud, Azure, Docker, Kubernetes, Jenkins" },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2 className="h2 section-head">Experience</h2>

        {experience.slice(0, MAIN_JOBS).map((job) => (
          <article key={job.company} className="split part">
            <div>
              <h3 className="h3">{job.company}</h3>
              <p className="t-small">{job.role}<br />{job.dates}</p>
            </div>
            <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}

        {experience.slice(MAIN_JOBS).map((job) => (
          <article key={job.company} className="split part">
            <div>
              <h3 className="h3">{job.company}</h3>
              <p className="t-small">{job.role}<br />{job.dates}</p>
            </div>
            <p className="part-body">{job.points[0]}</p>
          </article>
        ))}

        <div className="split part">
          <div>
            <h3 className="h3">{education.school}</h3>
            <p className="t-small">{education.dates}</p>
          </div>
          <p className="part-body">{`${education.degree}. GPA ${education.gpa}.`}</p>
        </div>

        <div className="split part">
          <h3 className="h3">Tools I use</h3>
          <dl className="tools">
            {tools.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
