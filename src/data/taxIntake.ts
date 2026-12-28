/** Live demo. Opens in a new tab. */
export const TAX_DEMO_URL = 'https://n8n.muteeblabs.uk/webhook/tax-intake'

/** Full setup guide. The link stays hidden until this is a real address. */
export const TAX_GUIDE_URL: string = 'PASTE_PUBLISHED_NOTION_GUIDE_URL'

/** End of January 31, 2027 in every US time zone (midnight in Hawaii). Then the page offers a call instead of the files. */
export const TAX_FREE_UNTIL = '2027-02-01T10:00:00Z'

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

/** What happens on the booked call. */
export const TAX_CALL = [
  'You show us how you collect documents today',
  'We show you which parts AI can take over',
  'You get a price before any work starts',
] as const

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
  ['Can I see the tracker in the demo?', "Yes. After you send a sample form, the demo shows a simple preview: your row next to two example clients. Your firm gets the tracker as a Google Sheet you can search, sort and filter. The demo runs in our accounts, so we get its office alerts. The Google Sheet behind it stays private because it holds other visitors' details."],
  ['Who can see my tracker?', "Only the people you share your Google Sheet with, such as your office staff. They open it with their own Google login. Your clients never see it. They only see their own checklist."],
  ['Who gets the emails?', "Your client gets a receipt after each accepted upload, listing what's still missing. Your office gets an email when a client has sent everything, or when the name on a form doesn't match. Only your office gets links to the tracker and Drive."],
  ['What does it cost to run?', 'The basic setup files are free until January 31, 2027, and yours to keep. You pay for your own n8n plan and AI usage. Reading a form usually costs less than a cent.'],
  ['What does a custom setup cost?', "It depends on what you need. Book a free call, tell us how your firm works, and we'll give you a price before any work starts."],
] as const
