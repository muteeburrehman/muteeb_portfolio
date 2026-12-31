const BASE = '/api/agent'

export type AgentCard =
  | { card: 'page'; path: string; name: string; summary: string }
  | { card: 'times'; topic: string }
  | { card: 'message'; message: string }

type AgentEvent =
  | { type: 'chat'; id: string }
  | { type: 'text'; text: string }
  | ({ type: 'card' } & AgentCard)
  /** The AI is off for now, so this chat can't take more messages. */
  | { type: 'closed' }
  | { type: 'done' }
  | { type: 'error'; message: string }

/** What the visitor finished in a card, so the assistant knows. */
export type AgentDone = 'booked' | 'sent'

const LOST = 'The connection was lost. Please try again.'

/** Has an error text that is safe to show. `ended` means this chat can't take more messages. */
export class AgentError extends Error {
  ended: boolean
  constructor(message: string, ended = false) {
    super(message)
    this.ended = ended
  }
}

export async function agentAvailable(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE}/status`)
    return res.ok && (await res.json()).available === true
  } catch {
    return false
  }
}

/** Sends one message and passes on the answer as it arrives. */
export async function askAgent(
  body: { chat_id?: string; message: string; page: string; done: AgentDone[] },
  onEvent: (event: Exclude<AgentEvent, { type: 'done' | 'error' }>) => void,
): Promise<void> {
  const res = await fetch(`${BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new AgentError(LOST)
  })
  if (!res.ok || !res.body) {
    const detail = await res.json().then((json) => json.detail, () => null)
    throw new AgentError(typeof detail === 'string' ? detail : LOST, [410, 429, 503].includes(res.status))
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
  let buffer = ''
  for (;;) {
    const { done, value } = await reader.read().catch(() => {
      throw new AgentError(LOST)
    })
    if (done) throw new AgentError(LOST)
    buffer += value
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''
    for (const line of lines) {
      const event: AgentEvent = JSON.parse(line)
      if (event.type === 'done') return
      if (event.type === 'error') throw new AgentError(event.message)
      onEvent(event)
    }
  }
}
