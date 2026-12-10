import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lead">That page doesn't exist or has moved.</p>
        <div className="actions">
          <Link to="/" className="btn btn--main">Go to the home page</Link>
        </div>
      </div>
    </section>
  )
}
