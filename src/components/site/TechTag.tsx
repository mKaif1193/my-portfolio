/** Small mono label for a technology name. */
export function TechTag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-md bg-paper-muted-surface px-2.5 py-1 font-mono text-xs text-paper-text">
      {children}
    </li>
  );
}

/** A wrapping list of tech tags. */
export function TechTagList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((item) => (
        <TechTag key={item}>{item}</TechTag>
      ))}
    </ul>
  );
}
