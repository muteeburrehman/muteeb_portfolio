import { Link } from 'react-router-dom'
import {
  DM_BOT_NAME,
  EMAIL,
  INSTAGRAM_COMPANY,
  INSTAGRAM_FOUNDER,
  LEGAL_ADDRESS_LINES,
  LEGAL_ENTITY,
  LEGAL_UPDATED,
} from '../data/portfolio'

const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

export function PrivacyPage() {
  return (
    <section className="page">
      <div className="wrap">
        <h1>Privacy Policy</h1>
        <p className="legal__date">Last updated: {LEGAL_UPDATED}</p>

        <div className="legal">
          <p>
            {LEGAL_ENTITY} ("Muteeb Labs", "we", "us") operates muteeblabs.com and "{DM_BOT_NAME}", an
            automated messaging tool we use on our Instagram accounts: {INSTAGRAM_COMPANY}, our company account, and{' '}
            {INSTAGRAM_FOUNDER}, the personal account of our founder. This policy explains
            what information we collect, how we use it and the choices you have.
          </p>

          <h2>Who we are</h2>
          <p>
            {LEGAL_ENTITY}, {LEGAL_ADDRESS_LINES.join(', ')}. Contact: {mail}
          </p>

          <h2>Information we collect</h2>
          <h3>1. Website</h3>
          <p>We only collect what you choose to send us through the forms and the chat on muteeblabs.com:</p>
          <ul>
            <li>
              <strong>Contact and consultation form:</strong> your name, email address, what you need help with,
              your description of the problem, and the timeline and budget range you pick, plus your company and
              phone number if you add them. If you book a call, we also keep the call time you choose and,
              if you came from one of our ads, the campaign name in the link.
            </li>
            <li>
              <strong>Tax page booking form:</strong> your name, email address and the call time you choose, plus your
              company, phone number and notes if you add them. If you came from one of our ads, we also record the
              campaign name in the link.
            </li>
          </ul>
          <p>
            <strong>Chat assistant:</strong> the chat on our website is answered by AI, not a person. What you type and
            the page you are on go to our server and to OpenAI, the company that provides the AI. We don't save
            the chat: our server forgets it about two hours after your last message. OpenAI doesn't
            use it to train its AI, and may keep it for up to 30 days to check for misuse, or longer if the law
            requires it. If you book a call or send a message from the chat, the details you
            enter there come to us like any other form and are not sent to the AI. Please don't type passwords or
            customer information into the chat.
          </p>
          <p>
            Our website does not use analytics, advertising cookies or tracking pixels. Like most websites, our web
            server keeps standard technical logs (such as IP address, browser type and the page requested) for
            security and troubleshooting.
          </p>

          <h3>2. Instagram automation</h3>
          <p>
            When you comment a keyword on a post or reel of one of these accounts, or tap a button in our Instagram
            direct messages, Instagram (Meta) sends us:
          </p>
          <ul>
            <li>your Instagram username and Instagram-scoped user ID</li>
            <li>the text of your comment and which post it was on</li>
            <li>whether you follow that account (used only to decide which message to send)</li>
            <li>the buttons you tap in our direct messages</li>
          </ul>
          <p>
            We do not receive your password, private messages with other people, or any information from your
            account beyond the above.
          </p>

          <h3 id="tax-demo">3. Tax document demo</h3>
          <p>
            Our tax document demo is for fictional sample forms only. Please do not upload real tax documents. When
            you try it, we collect:
          </p>
          <ul>
            <li>the email address you enter</li>
            <li>the photo you upload</li>
            <li>what AI reads from the photo: the form type, tax year, name and issuer</li>
          </ul>
          <p>
            OpenAI reads the photo for us. We keep accepted photos in our Google Drive and the results in a Google
            Sheet. We email you a receipt and up to two follow-ups about the tool, and you can unsubscribe from the
            follow-ups with one click. This covers our demo only: a firm that installs the tool runs it in its own
            accounts and is responsible for its own clients' information.
          </p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your comment and send you the link or resource you requested by direct message.</li>
            <li>To check whether you follow the account when an offer is for followers.</li>
            <li>
              To keep a simple record of which resource was sent to whom, so we do not send duplicates and can
              measure which content is useful.
            </li>
            <li>To answer messages and calls booked on our website, and to email you about them.</li>
          </ul>
          <p>We do not sell your information, and we do not use it for advertising profiles.</p>

          <h2>Sharing</h2>
          <p>
            We share information only with service providers that help us run these services (our hosting
            provider, Google, which delivers our email and stores demo uploads, OpenAI, which reads photos uploaded to
            the tax document demo, OpenAI, which answers in the website chat, and Meta Platforms, which delivers Instagram messages), or
            when required by law.
          </p>

          <h2>Retention</h2>
          <p>
            Instagram automation records are kept for up to 12 months and then deleted. Website messages and
            bookings are kept as long as needed to respond and for normal business records. Tax demo uploads are
            kept until we clear the demo or you ask us to delete them.
          </p>

          <h2>Your choices and rights</h2>
          <p>
            You can ask us to access or delete your information at any time; see our{' '}
            <Link to="/data-deletion">Data Deletion page</Link> or email {mail}. You can stop receiving automated
            messages by not commenting keywords, or by blocking or restricting the account on Instagram.
          </p>

          <h2>Children</h2>
          <p>
            Our services are not directed to children under 13, and we do not knowingly collect their information.
          </p>

          <h2>Changes</h2>
          <p>We may update this policy. The "Last updated" date shows the latest version.</p>

          <h2>Contact</h2>
          <p>{mail}</p>
        </div>
      </div>
    </section>
  )
}
