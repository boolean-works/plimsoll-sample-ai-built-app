type Class = { id: string; name: string; description: string; price: number }

export function ClassCard({ cls }: { cls: Class }) {
  return (
    <article>
      <h3>{cls.name}</h3>
      <div dangerouslySetInnerHTML={{ __html: cls.description }} />
      <p>£{cls.price}</p>
    </article>
  )
}
