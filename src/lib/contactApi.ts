const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_API_URL as string | undefined)?.trim() || '/api/contact'

export type ContactMessage = {
  name: string
  email: string
  company?: string
  phone?: string
  topic: string
  message: string
}

/** Sends the visitor's message. Throws an error with text that is safe to show them. */
export async function sendContactMessage(message: ContactMessage): Promise<void> {
  let res: Response
  try {
    res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    })
  } catch {
    throw new Error('We could not reach our server. Check your connection and try again.')
  }
  if (res.ok) return
  throw new Error(
    res.status === 422
      ? 'Something in your answers was not accepted. Please check your name, email and phone.'
      : 'Your message was not sent. Please try again, or email us instead.',
  )
}
