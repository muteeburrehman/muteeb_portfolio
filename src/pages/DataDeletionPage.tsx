import { DM_BOT_NAME, EMAIL, INSTAGRAM_ACCOUNTS, LEGAL_ENTITY, LEGAL_UPDATED } from '../data/portfolio'

const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

export function DataDeletionPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Data Deletion Instructions</h1>
        <p className="legal__date">Last updated: {LEGAL_UPDATED}</p>

        <div className="legal">
          <p>
            You can ask {LEGAL_ENTITY} to delete any information we hold about you, including information received
            through our Instagram accounts {INSTAGRAM_ACCOUNTS} and our app "{DM_BOT_NAME}".
          </p>

          <h2>How to request deletion</h2>
          <ol>
            <li>
              Email {mail} with the subject "Data deletion request".
            </li>
            <li>Include your Instagram username (and the email you used on our website, if any).</li>
            <li>We will delete your information within 30 days and confirm by email.</li>
          </ol>

          <h2>What gets deleted</h2>
          <p>
            Your Instagram username and ID, the comments and button interactions we recorded, and any information
            you submitted through our website forms or our tax document demo, including uploaded photos.
          </p>

          <h2>Removing app access</h2>
          <p>
            {DM_BOT_NAME} does not log you in or connect to your Instagram account. It only replies to comments on
            our own posts, so there is no app permission to remove on your side. To stop all messages, you can
            block or restrict the account (or both) on Instagram.
          </p>

          <h2>Questions</h2>
          <p>{mail}</p>
        </div>
      </div>
    </section>
  )
}
