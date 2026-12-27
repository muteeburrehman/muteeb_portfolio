/** One short note about the confirmation email, used wherever we send one. */
export function EmailInboxNotice({ email, className = '' }: { email?: string; className?: string }) {
  return (
    <p className={`email-inbox-notice ${className}`.trim()}>
      We're also sending a confirmation{email ? <> to <strong>{email}</strong></> : ' by email'}. If it isn't in your
      inbox in a few minutes, look in <strong>Spam</strong> and choose <strong>Not spam</strong>.
    </p>
  )
}
