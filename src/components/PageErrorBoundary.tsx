import { Component, type ReactNode } from 'react'

/** Keeps the header and footer when part of a page can't load, for example on a weak connection. */
export class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section className="sec">
        <div className="wrap">
          <h1>This page didn't load</h1>
          <p>Check your connection and try again.</p>
          <button type="button" className="btn btn--main" style={{ marginTop: 24 }} onClick={() => window.location.reload()}>Try again</button>
        </div>
      </section>
    )
  }
}
