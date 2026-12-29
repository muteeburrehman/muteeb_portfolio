import { NAME } from '../data/portfolio'

export function FounderCard() {
  return (
    <div className="person">
      <img src="/work/muteeb-navy-face.webp" alt="" width={104} height={104} loading="lazy" />
      <div>
        <h3>{NAME}</h3>
        <p>Founder and lead engineer</p>
      </div>
    </div>
  )
}
