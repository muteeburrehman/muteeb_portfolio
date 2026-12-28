/** The live demo's upload address (n8n). */
export const TAX_UPLOAD_URL = 'https://n8n.muteeblabs.uk/webhook/tax-intake/upload'

type Cell = readonly [label: string, value: string, wide?: boolean]
export type SampleForm = { id: 'W-2' | '1099-INT' | '1098'; name: string; from: string; color: string; cells: readonly Cell[] }

/** Fictional forms. The same data draws the pictures on the page and the photo sent to the AI. */
export const SAMPLE_FORMS: readonly SampleForm[] = [
  {
    id: 'W-2', name: 'Wage and Tax Statement', from: 'Brightline Logistics Inc.', color: '#a3262d',
    cells: [
      ["Employee's name", 'Jordan Ellis'], ["Employee's SSN", 'XXX-XX-4821'],
      ["Employer's name", 'Brightline Logistics Inc.', true],
      ['1  Wages, tips, other comp.', '68,450.00'], ['2  Federal income tax withheld', '7,912.00'],
      ['3  Social security wages', '68,450.00'], ['4  Social security tax withheld', '4,243.90'],
    ],
  },
  {
    id: '1099-INT', name: 'Interest Income', from: 'Lakeshore Community Bank', color: '#1e5aa0',
    cells: [
      ["Recipient's name", 'Jordan Ellis'], ["Recipient's TIN", 'XXX-XX-4821'],
      ["Payer's name", 'Lakeshore Community Bank', true],
      ['1  Interest income', '412.37'], ['4  Federal income tax withheld', '0.00'],
    ],
  },
  {
    id: '1098', name: 'Mortgage Interest Statement', from: 'Cedar Ridge Home Loans', color: '#1e7850',
    cells: [
      ["Borrower's name", 'Jordan Ellis'], ["Borrower's TIN", 'XXX-XX-4821'],
      ["Lender's name", 'Cedar Ridge Home Loans', true],
      ['1  Mortgage interest received', '9,684.12'], ['2  Outstanding principal', '287,500.00'],
    ],
  },
]

/** Example clients: name, then W-2, 1099-INT and 1098 (true = received). */
export const TRACKER_CLIENTS = [
  ['Maria Lopez', true, true, true],
  ['Sam Carter', false, true, false],
  ['Priya Shah', true, true, false],
  ['Tom Becker', true, true, true],
  ['Ana Ruiz', false, false, true],
] as const

/** Feature, in the free files, in the paid setup. */
export const TAX_COMPARE = [
  ['Upload page and AI reading', 'Basic design', 'Your logo and colors'],
  ['Google Sheet tracker', 'Blank template', 'Set up with your clients'],
  ['Connecting n8n, Google and AI', 'You do it', 'We do it'],
  ['Testing before you go live', 'You do it', 'We test it with you'],
  ['Reminders and private client links', '', 'Available as extras'],
  ['Client portal', '', 'Available as an extra'],
] as const
