type Class = { id: string; name: string; description: string; price: number }

/** Descriptions are rendered as text, so markup typed into the admin can't run in a visitor's browser. */
export function ClassCard({ cls }: { cls: Class }) {
  return (
    <article>
      <h3>{cls.name}</h3>
      <p>{cls.description}</p>
      <p>£{(cls.price / 100).toFixed(2)}</p>
    </article>
  )
}
