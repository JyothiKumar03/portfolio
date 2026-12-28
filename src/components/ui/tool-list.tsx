import { toolGroups } from "@/data/content"

export const ToolList = () => (
  <dl className="grid gap-5">
    {toolGroups.map((group) => (
      <div key={group.title}>
        <dt className="font-medium text-ink">{group.title}</dt>
        <dd>{group.list}</dd>
      </div>
    ))}
  </dl>
)
