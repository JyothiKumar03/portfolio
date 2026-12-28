export const BulletList = ({ items }: { items: readonly string[] }) => (
  <ul className="grid list-disc gap-3 pl-5 text-pretty marker:text-muted">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
)
