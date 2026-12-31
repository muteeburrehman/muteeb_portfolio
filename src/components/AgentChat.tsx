import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AgentError, askAgent, type AgentCard, type AgentDone } from '../lib/agentApi'
import { sendContactMessage } from '../lib/contactApi'
import { CallPicker } from './CallPicker'
import { ArrowIcon, CheckIcon, CloseIcon } from './icons'
import '../styles/agent.css'

type Turn = { from: 'visitor' | 'agent'; text: string; cards: AgentCard[] }

const STARTERS = [
  'My team spends hours on email and data entry',
  'I need an app or website for my business',
  "I want to use AI but don't know where to start",
  'I need promo videos',
]
const MAX_LENGTH = 1000

function MessageCard({ message, onSent }: { message: string; onSent: () => void }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (state !== 'idle') return
    const data = new FormData(event.currentTarget)
    const value = (name: string) => String(data.get(name)).trim()
    setState('sending')
    setError('')
    try {
      await sendContactMessage({
        name: value('name'),
        email: value('email'),
        message: value('message'),
        topic: 'Question from the website assistant',
      })
      setState('sent')
      onSent()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your message was not sent. Please try again.')
      setState('idle')
    }
  }

  if (state === 'sent') {
    return (
      <p className="agent__sent" role="status">
        <CheckIcon className="h-5 w-5" /> Sent to Muteeb. We usually reply within one day.
      </p>
    )
  }
  return (
    <form className="agent__card agent__form" onSubmit={submit}>
      <h3>Send this to Muteeb</h3>
      <label><span>Message</span><textarea name="message" className="form-input form-textarea" rows={4} required minLength={10} maxLength={3000} defaultValue={message} /></label>
      <label><span>Your name</span><input name="name" className="form-input" required minLength={2} maxLength={200} autoComplete="name" /></label>
      <label><span>Email</span><input name="email" type="email" className="form-input" required maxLength={254} autoComplete="email" /></label>
      {error && <p className="agent__error" role="alert">{error}</p>}
      <button type="submit" className="btn btn--main" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
    </form>
  )
}

export function AgentChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation()
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [closed, setClosed] = useState(false)
  const [error, setError] = useState<{ text: string; ended: boolean } | null>(null)
  const chatId = useRef<string>(undefined)
  const done = useRef<AgentDone[]>([])
  const input = useRef<HTMLTextAreaElement>(null)
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])

  // Keep the newest question at the top, so its answer and any card under it are in view.
  const last = turns.at(-1)
  const shape = `${turns.length}/${last?.text.length ?? 0}/${last?.cards.length ?? 0}`
  useEffect(() => {
    const box = log.current
    const asked = box?.querySelectorAll<HTMLElement>('.agent__me')
    const question = asked?.[asked.length - 1]
    if (box && question) box.scrollTop += question.getBoundingClientRect().top - box.getBoundingClientRect().top - 20
  }, [shape])

  useEffect(() => {
    if (error && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [error])

  const send = async (text: string) => {
    const message = text.trim()
    if (!message || busy || closed || error?.ended) return
    const finished = done.current
    done.current = []
    setBusy(true)
    setError(null)
    setDraft('')
    setTurns((all) => [...all, { from: 'visitor', text: message, cards: [] }, { from: 'agent', text: '', cards: [] }])
    const update = (change: (turn: Turn) => Turn) =>
      setTurns((all) => [...all.slice(0, -1), change(all[all.length - 1])])
    try {
      await askAgent({ chat_id: chatId.current, message, page: pathname, done: finished }, (event) => {
        if (event.type === 'chat') chatId.current = event.id
        else if (event.type === 'text') update((turn) => ({ ...turn, text: turn.text + event.text }))
        else if (event.type === 'closed') setClosed(true)
        else update((turn) => ({ ...turn, cards: [...turn.cards, event] }))
      })
    } catch (err) {
      const known = err instanceof AgentError ? err : new AgentError('Something went wrong. Please try again.')
      // The server forgets a failed message, so take it off the screen and hand it back to edit.
      done.current = finished
      setTurns((all) => all.slice(0, -2))
      setDraft((now) => now || message)
      setError({ text: known.message, ended: known.ended })
    } finally {
      setBusy(false)
    }
  }

  const restart = () => {
    chatId.current = undefined
    done.current = []
    setTurns([])
    setError(null)
    input.current?.focus()
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') onClose()
  }

  /** On a phone the chat fills the screen, so step aside to show the page. */
  const follow = () => {
    if (window.matchMedia('(max-width: 640px)').matches) onClose()
  }

  return (
    <section className="agent" role="dialog" aria-label="Chat with our AI assistant" hidden={!open} onKeyDown={onKeyDown}>
      <div className="agent__top">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect width="32" height="32" rx="7" fill="#0b3d30" />
          <path d="M7 23V9h3.6l5.4 8 5.4-8H25v14h-3.6v-8.3L16 22.5l-5.4-7.8V23z" fill="#c9f7df" />
        </svg>
        <div>
          <h2>Muteeb Labs assistant</h2>
          <p>AI, not a person</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat"><CloseIcon /></button>
      </div>

      <div className="agent__log" ref={log} role="log" aria-busy={busy} tabIndex={0} aria-label="Conversation">
        <div className="agent__turn">
          <p className="agent__text">Hi! Tell me what you want to get done, and I'll show you the service that fits.</p>
          {turns.length === 0 && !error && (
            <ul className="agent__starters" aria-label="Examples">
              {STARTERS.map((text) => (
                <li key={text}><button type="button" onClick={() => send(text)}>{text}</button></li>
              ))}
            </ul>
          )}
        </div>
        {turns.map((turn, index) =>
          turn.from === 'visitor' ? (
            <p key={index} className="agent__me">{turn.text}</p>
          ) : (
            <div key={index} className="agent__turn">
              {turn.text ? (
                <p className="agent__text">{turn.text}</p>
              ) : (
                busy && index === turns.length - 1 && <p className="agent__wait"><span className="sr-only">Writing an answer</span><i /><i /><i /></p>
              )}
              {/* Cards wait for the words that introduce them. */}
              {(turn.text || !busy) && turn.cards.map((item, key) =>
                item.card === 'page' ? (
                  <Link key={key} to={item.path} className="agent__card agent__page" onClick={follow}>
                    <span><b>{item.name}</b>{item.summary}</span>
                    <ArrowIcon />
                  </Link>
                ) : item.card === 'times' ? (
                  <div key={key} className="agent__card">
                    <p className="agent__about"><b>Free 30-minute video call</b>About: {item.topic}</p>
                    <CallPicker
                      topic={item.topic}
                      source="website_assistant"
                      companyLabel="Company"
                      notesHint="For example, the tools you use today"
                      onBooked={() => done.current.push('booked')}
                    />
                  </div>
                ) : (
                  <MessageCard key={key} message={item.message} onSent={() => done.current.push('sent')} />
                ),
              )}
            </div>
          ),
        )}
        {error && (
          <div className="agent__error" role="alert">
            <p>{error.text}</p>
            {error.ended && (
              <p>
                <Link to="/book" className="link" onClick={follow}>Book a call</Link>
                <Link to="/contact" className="link" onClick={follow}>Send a message</Link>
                <button type="button" className="link" onClick={restart}>Start a new chat</button>
              </p>
            )}
          </div>
        )}
      </div>

      {!closed && <form className="agent__ask" onSubmit={(event) => { event.preventDefault(); send(draft) }}>
        <label className="sr-only" htmlFor="agent-message">Your message</label>
        <textarea
          id="agent-message"
          ref={input}
          rows={1}
          value={draft}
          maxLength={MAX_LENGTH}
          placeholder="What do you want to get done?"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              send(draft)
            }
          }}
        />
        <button type="submit" disabled={busy || !draft.trim() || error?.ended} aria-label="Send"><ArrowIcon /></button>
      </form>}
      <p className="agent__note">
        AI can make mistakes. Please don't share passwords or customer files. <Link to="/privacy" className="link" onClick={follow}>Privacy</Link>
      </p>
    </section>
  )
}
