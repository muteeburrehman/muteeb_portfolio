import type { SampleForm } from '../data/taxDemo'

/** A small picture of a fictional tax form. It scales with its container. */
export function TaxPaper({ form }: { form: SampleForm }) {
  return (
    <span className="paper" style={{ color: form.color }} aria-hidden="true">
      <span className="paper__in">
        <span className="paper__top"><b>{form.id}</b><span>{form.name}</span><b>2026</b></span>
        <span className="paper__grid">
          {form.cells.map(([label, value, wide]) => (
            <span key={label} className={wide ? 'is-wide' : undefined}><i>{label}</i>{value}</span>
          ))}
        </span>
        <span className="paper__mark">SAMPLE</span>
      </span>
    </span>
  )
}
