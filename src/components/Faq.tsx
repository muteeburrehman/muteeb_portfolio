type FaqProps = {
  title: string
  items: readonly (readonly [string, string])[]
  className?: string
}

export function Faq({ title, items, className = 'sec' }: FaqProps) {
  return (
    <section id="faq" className={className}>
      <div className="wrap split">
        <h2>{title}</h2>
        <div className="faq">
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
