export const faq = [
  {
    "question": "Is the RO AMC Excel sheet really free?",
    "answer": "Yes. Both the Excel register and the printable service card are free to download and use. You do not need to sign up."
  },
  {
    "question": "What columns are in an RO service register?",
    "answer": "This register has customer ID, customer name, WhatsApp phone, area or city, machine model, install date, AMC plan, AMC start, AMC end, AMC amount, service interval in days, last service date, next service due, days left, service status, AMC status, assigned technician and notes."
  },
  {
    "question": "Can I open it in Google Sheets?",
    "answer": "Yes. Upload the .xlsx file to Google Drive and open it with Google Sheets. Formulas, drop-down lists and colours are kept in normal use, but check the colours once after upload."
  },
  {
    "question": "How often should RO filters be changed?",
    "answer": "As a general guide, sediment filters every 3 to 6 months, pre-carbon and post-carbon filters every 6 to 12 months, the UV lamp about every 12 months, and the RO membrane every 1.5 to 3 years. Follow the purifier maker's manual and your local water quality."
  },
  {
    "question": "Can I print the service card for my customers?",
    "answer": "Yes. The PDF is A4 landscape with two A5 cards per sheet and a cut line. Write your shop name and phone in the box at the top."
  },
  {
    "question": "Can I move this list into LeadBuddie later?",
    "answer": "Yes. LeadBuddie can import an Excel customer list. Name and phone are the required details."
  },
  {
    "question": "How much does LeadBuddie cost?",
    "answer": "Mini is ₹499 a month, Starter ₹999, Growth ₹1,999 and Scale ₹3,999. Prices are flat. Every new signup gets 1 month of Growth free, and signing up starts that trial. Mini is paid from day one."
  }
]

export const sheets = [
  "Start Here: plain-English steps, a colour guide, and typical filter-change intervals for sediment, pre-carbon, RO membrane, UV lamp and post-carbon filters.",
  "AMC & Service Register: one row per customer with Customer ID, name, WhatsApp phone, area, machine model, install date, AMC plan, AMC start and end, AMC amount, service interval, last service date, assigned technician and notes. The sheet calculates Next Service Due, Days Left, Service Status (Overdue, Due This Week, Upcoming) and AMC Status (Expired, Renew Soon, Active, No AMC).",
  "Visit & Parts Log: one row per visit with job type, parts used, TDS in and out, amount collected, payment mode (Cash, UPI, Pending) and technician, with totals at the bottom.",
  "Monthly Summary: live totals for customers, active AMCs, AMCs expiring in 30 days, expired AMCs, overdue services, services due this week, visits logged, revenue collected and pending payments."
]

export const card = [
  "A blank box for your shop name, stamp and phone, so any RO dealer can use it.",
  "Customer name, phone, address, RO model, serial number, install date, AMC plan, AMC start and AMC end.",
  "A 12-row service history table: date, service or filter changed, TDS in / out, parts replaced, next due date, amount and technician signature.",
  "A small LeadBuddie footer."
]

export const steps = [
  "Download the Excel file and open it on a laptop, or upload it to Google Sheets.",
  "Delete the grey [Example] rows.",
  "Add one customer per row. Customer name and phone are enough to start.",
  "Enter the last service date and how many days between services (for example 90). The next due date, days left and status fill in by themselves.",
  "After each visit, add a line to the Visit & Parts Log and update the last service date on the register.",
  "Once a week, filter by Service Status and call the Overdue and Due This Week customers first. Check AMC Status for Renew Soon and Expired contracts.",
  "Write each visit on the customer's printed service card too, so the customer can see the work done."
]

export const comparison = [
  [
    "Cost",
    "Free",
    "Mini ₹499, Starter ₹999, Growth ₹1,999, Scale ₹3,999 a month. Flat prices."
  ],
  [
    "Best for",
    "A small list that one person keeps up to date",
    "Shops where several people or engineers need the same up-to-date list"
  ],
  [
    "Due dates",
    "Formulas calculate next service due and days left",
    "Service due list and AMC renewals list, updated when a visit is closed"
  ],
  [
    "Reminders",
    "You check the sheet and call or message yourself",
    "Service Due opens a pre-filled WhatsApp message and you tap Send. WhatsApp is optional."
  ],
  [
    "On the phone, in the field",
    "Possible, but editing sheets on a phone is awkward",
    "Runs in a phone browser; engineer jobs and the Engineer app are on Growth and Scale"
  ],
  [
    "Moving over",
    "Your starting point",
    "Import your Excel customer list"
  ]
]
