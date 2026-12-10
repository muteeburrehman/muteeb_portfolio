import { Link } from 'react-router-dom'
import type { Service } from '../data/services'
import { Scene } from './Scene'

export function ServiceCard({ service, sizes }: { service: Service; sizes?: string }) {
  return (
    <Link to={service.path} className="card">
      <Scene image={service.image} alt="" sizes={sizes} />
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
    </Link>
  )
}
