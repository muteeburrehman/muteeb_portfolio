import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { agentAvailable } from '../lib/agentApi'
import { ChatIcon } from './icons'

const loadChat = () => import('./AgentChat')
const AgentChat = lazy(() => loadChat().then((m) => ({ default: m.AgentChat })))

/** These pages already have one job, and a floating button would cover their forms. */
const QUIET_PAGES = ['/book', '/book/cancel', '/contact', '/tax-intake', '/tax-demo', '/privacy', '/data-deletion']

/** The chat button. It stays hidden while the assistant is switched off on the server. */
export function AgentLauncher() {
  const { pathname } = useLocation()
  const [available, setAvailable] = useState(false)
  const [started, setStarted] = useState(false)
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    agentAvailable().then(setAvailable)
  }, [])

  if (!available) return null

  const close = () => {
    setOpen(false)
    // The button is only on the page again after this update.
    requestAnimationFrame(() => button.current?.focus())
  }

  return (
    <>
      {!open && !QUIET_PAGES.includes(pathname.replace(/\/$/, '')) && (
        <button
          ref={button}
          type="button"
          className="agent-open"
          onPointerEnter={loadChat}
          onClick={() => { setStarted(true); setOpen(true) }}
        >
          <ChatIcon />
          {started ? 'Back to your chat' : 'What do you need?'}
        </button>
      )}
      {started && (
        <Suspense fallback={null}>
          <AgentChat open={open} onClose={close} />
        </Suspense>
      )}
    </>
  )
}
