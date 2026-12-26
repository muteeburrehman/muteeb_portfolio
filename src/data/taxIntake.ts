/** Live demo. Opens in a new tab. */
export const TAX_DEMO_URL = 'https://n8n.muteeblabs.uk/webhook/tax-intake'

/** Full setup guide. The link stays hidden until this is a real address. */
export const TAX_GUIDE_URL: string = 'PASTE_PUBLISHED_NOTION_GUIDE_URL'

export const TAX_DOWNLOADS = [
  { label: 'n8n workflow (JSON)', note: 'Import into n8n', href: '/downloads/tax-intake/INTAKE-01-AI-Tax-Document-Intake.json' },
  { label: 'Tracker sheet template', note: 'Import into Google Sheets', href: '/downloads/tax-intake/INTAKE-01-Clients-tracker-template.xlsx' },
  { label: 'Sample tax forms', note: 'Fictional, for testing', href: '/downloads/tax-intake/INTAKE-01-Sample-tax-documents-fictional.zip' },
] as const

export const TAX_TRUST = [
  'Files stay in your own Google Drive',
  'SSNs kept out of your tracker',
  'Wrong name or year? Rejected automatically',
] as const

/** The three ways to use it. The last one is highlighted. */
export const TAX_OPTIONS = [
  { tag: 'Demo', title: 'See the idea', points: ['Runs in our accounts for a made-up tax firm', 'Sample forms only, no real documents', 'Shows how AI reads and files a form'], cta: 'Try the live demo', href: TAX_DEMO_URL },
  { tag: 'Free', title: 'Run the basic version', points: ['The basic workflow, tracker and setup guide', 'You install it in your own accounts', 'No custom features or reminders'], cta: 'Get the free setup files', href: '#setup' },
  { tag: 'Custom', title: 'Have it built for your firm', points: ['Your branding, client list and checklist', 'Extras such as private client links, reminders or PDF uploads', 'We build it, test it and set it up with you'], cta: 'Book a free setup call', href: '#book' },
] as const

export const TAX_STEPS = [
  ['Snap a photo', 'The client opens your upload link and takes a picture of the form.'],
  ['AI reads it', "It recognizes the form, the tax year and the client's name."],
  ['Filed for you', "Saved and named in that client's Google Drive folder."],
  ['Tracker updates', "Your sheet ticks it off, the client sees what's still missing, and your office gets an email when everything is in."],
] as const

export const TAX_SCREENS = [
  {
    caption: 'The client uploads in seconds',
    alt: 'Upload form with an email address filled in, a photo of a sample W-2 being recognized, and a Send securely button',
  },
  {
    caption: "They see exactly what's still missing",
    alt: 'Message saying Got it, Jordan, with a checklist: W-2 just received, 1099-INT and 1098 mortgage statement still needed',
  },
  {
    caption: 'Your firm sees the tracker update',
    alt: 'Client tracker with three clients. The W-2 for Jordan Ellis is now received, the file is saved to Drive and a receipt is emailed',
  },
] as const

export const TAX_CHECKS = [
  ['Wrong person', "If the first or last name on the form doesn't match the client in your tracker, it's rejected and your office gets an email alert."],
  ['Wrong year', "Last year's W-2 is rejected and the client is asked for this season's form."],
  ['Unreadable photo', "If the AI can't read the form, name or tax year, the client is asked to retake the photo."],
  ['Sensitive numbers', 'The AI is told not to return SSNs, TINs or account numbers, and your tracker never stores them. The photo itself is saved in your Drive, so any number printed on the form is still in that file.'],
] as const

/** Same steps as the note inside the downloadable workflow. */
export const TAX_SETUP = [
  ['Add the tracker', 'Import the tracker template into Google Sheets. Keep the tab name “Clients” and add your clients with their full legal names.'],
  ['Import the workflow', 'In n8n, import the workflow file, then paste your sheet’s link into “Find client” and “Update tracker”.'],
  ['Connect your accounts', 'Choose your own Google Sheets, Google Drive, Gmail and OpenAI accounts on the steps that use them.'],
  ['Add your firm’s details', 'Set your firm name and tax year in “Build page”, the tax year in “Match document to checklist”, and your tracker link in “Build emails”. There, replace the example office email with yours, or no office alerts are sent.'],
  ['Publish and test', 'Publish the workflow, open your upload page and send a sample form before you share the link with clients.'],
] as const

export const TAX_OWNED = ['Your Google account', 'Your client list', 'Your branding'] as const

export const TAX_DONE_FOR_YOU = [
  "Your firm's name, logo and colors on the upload page and emails",
  'Running in your own Google Drive, Sheets and Gmail',
  'Your own client list and document checklist per client',
  'The upload link added to your website and client emails',
  'Extras if you need them, such as private client links, reminders, PDF uploads or a client portal',
  'Tested end to end with you before you go live',
] as const

export const TAX_FAQ = [
  ['Is my client data safe?', "Your setup runs in your own accounts, and documents don't go through Muteeb Labs' servers. Each photo is sent to OpenAI, through your own OpenAI account, to be read. It is then saved in your Google Drive, including any SSN printed on it. Before using it with real clients, check that this fits your firm's consent and data security rules."],
  ['Can the AI make mistakes?', "Yes. The name and year checks catch many wrong uploads, but AI can misread a form. Review each document before you use it on a return."],
  ['What forms does it handle?', "W-2s, 1099s (NEC, INT, B), 1098 mortgage statements and the first page of last year's tax return. It reads photos (JPG, PNG or WEBP), not PDFs."],
  ['Do my clients need an app or an account?', 'No. They open one link on their phone, enter their email and take a photo.'],
  ['What does it cost to run?', 'The workflow is free. You pay for your own n8n plan and AI usage. Reading a form usually costs less than a cent.'],
  ['What does a custom setup cost?', "It depends on what you need. Book a free call, tell us how your firm works, and we'll give you a price before any work starts."],
] as const
