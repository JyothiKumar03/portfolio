type IconRule = { match: string[]; id: string }

// Order matters: the first rule whose keyword appears in the label wins.
const ICON_RULES: IconRule[] = [
  { match: ["typescript"], id: "typescript" },
  { match: ["python"], id: "python" },
  { match: ["next"], id: "nextjs" },
  { match: ["react"], id: "react" },
  { match: ["node", "express"], id: "nodejs" },
  { match: ["postgres", "neon", "pgvector"], id: "postgres" },
  { match: ["mongo"], id: "mongodb" },
  { match: ["mysql"], id: "mysql" },
  { match: ["aws"], id: "aws" },
  { match: ["docker"], id: "docker" },
  { match: ["kubernetes"], id: "kubernetes" },
  { match: ["openai", "gpt"], id: "openai" },
  { match: ["claude", "anthropic"], id: "claude" },
  { match: ["gemini"], id: "gemini" },
  { match: ["deepseek"], id: "deepseek" },
  { match: ["deepgram"], id: "deepgram" },
  { match: ["livekit"], id: "livekit" },
  { match: ["twilio"], id: "twilio" },
  { match: ["mcp"], id: "mcp" },
  { match: ["codex"], id: "codex" },
  { match: ["vercel"], id: "vercel" },
  { match: ["npm"], id: "npm" },
]

const iconFor = (label: string) => {
  const lower = label.toLowerCase()
  return ICON_RULES.find((rule) => rule.match.some((keyword) => lower.includes(keyword)))?.id ?? null
}

/** A logo on a white tile, so its own colours read by day and by night. */
const IconTile = ({ id }: { id: string }) => (
  <span className="inline-grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-white">
    {/* Small static SVGs that next/image would not optimise. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/icons/${id}.svg`} alt="" className="size-[1.125rem] object-contain" />
  </span>
)

export const StackChip = ({ label }: { label: string }) => {
  const icon = iconFor(label)
  return (
    <span className="inline-flex min-h-7 items-center gap-2 text-ink">
      {icon ? <IconTile id={icon} /> : null}
      {label}
    </span>
  )
}
