/**
 * data/phishing.js — Fictional phishing email scenarios.
 *
 * CONTENT CONTRACT:
 * - Every email, sender, domain and URL below is entirely fictional and
 *   created for training purposes only.
 * - Domains use reserved example TLDs (.example / .invalid) so no displayed
 *   address can resolve to a real site.
 * - Attachments are described in text only; no files exist or download.
 * - URLs are displayed as non-clickable text and are never visited or
 *   fetched by the simulator.
 */

export const PHISHING_EMAILS = [
  {
    id: "p01",
    difficulty: "easy",
    category: "Domain impersonation",
    sender: "Microsoft Account Security <no-reply@secure-m1crosoft-verify.example>",
    subject: "URGENT: Unusual sign-in detected — action required within 24 hours",
    body:
      "Dear Customer,\n\n" +
      "We detected an unusual sign-in attempt on your account from a location we do not recognize. " +
      "If this was not you, your account will be PERMANENTLY SUSPENDED within 24 hours.\n\n" +
      "To secure your account, verify your identity immediately:\n" +
      "http://secure-m1crosoft-verify.example/confirm?id=883712\n\n" +
      "Thank you for your cooperation.\nMicrosoft Security Team",
    links: ["http://secure-m1crosoft-verify.example/confirm?id=883712"],
    isPhishing: true,
    redFlags: [
      "The domain misspells the brand: 'm1crosoft' uses the digit 1 instead of the letter i (typosquatting)",
      "Generic greeting ('Dear Customer') instead of your name",
      "Threat of permanent suspension within 24 hours — manufactured urgency",
      "The link uses http:// rather than https://",
    ],
    explanation:
      "This is a classic phishing email. The sender impersonates a well-known company, but the domain " +
      "'secure-m1crosoft-verify.example' is not an official Microsoft domain — swapping the letter 'i' for " +
      "the digit '1' is a common typosquatting trick. The 24-hour suspension threat exists to pressure you " +
      "into clicking before you think. A common sign of phishing is this combination of urgency plus a " +
      "look-alike domain.",
    keyLesson:
      "Inspect the actual domain in the sender address, not the display name. When an email warns of " +
      "immediate consequences, slow down — real companies rarely give you a 24-hour ultimatum.",
  },
  {
    id: "p02",
    difficulty: "easy",
    category: "Prize scam",
    sender: "Lucky Draw Committee <winner-notice@prizes-drop.example>",
    subject: "CONGRATULATIONS! You have won RM 25,000.00 in our monthly draw!!!",
    body:
      "Dear Winner,\n\n" +
      "Your email address was selected in our monthly international draw! You have WON RM 25,000.00!!!\n\n" +
      "To claim your prize, simply reply to this email with your full name, phone number, " +
      "bank account number and a copy of your IC for verification.\n\n" +
      "Hurry! Unclaimed prizes expire in 48 hours.\n\n" +
      "Yours faithfully,\nThe Lucky Draw Committee",
    links: [],
    isPhishing: true,
    redFlags: [
      "You cannot win a draw you never entered",
      "Asks for bank account number and a copy of your IC by email",
      "Expiry deadline of 48 hours creates pressure",
      "Excessive exclamation marks and exaggerated prize amount",
    ],
    explanation:
      "No legitimate lottery pays a prize to someone who never entered, and no genuine organizer needs " +
      "your bank account number or identity documents over email. The 'prize' is bait: anyone who replies " +
      "will be asked for 'processing fees' or their banking details. Prizes you never entered for are a " +
      "reliable sign of a scam.",
    keyLesson:
      "Never send identity documents or banking details by email to claim a prize. If you truly won " +
      "something, you would not have to pay or disclose anything to receive it.",
  },
  {
    id: "p03",
    difficulty: "medium",
    category: "Credential request",
    sender: "IT Helpdesk <it-support@company-portal-reset.example>",
    subject: "Password expiring today — confirm your credentials",
    body:
      "Hello,\n\n" +
      "Our records show your email password expires today. To avoid losing access to your mailbox, " +
      "confirm your current username and password at the secure portal below:\n\n" +
      "https://company-portal-reset.example/password/confirm\n\n" +
      "Failure to confirm will result in mailbox deactivation.\n\n" +
      "IT Support Team",
    links: ["https://company-portal-reset.example/password/confirm"],
    isPhishing: true,
    redFlags: [
      "No legitimate IT department asks for your current password",
      "Vague, unbranded sender address",
      "Mailbox deactivation threat if you do not comply",
      "The page asks you to 'confirm' (i.e., hand over) credentials",
    ],
    explanation:
      "Requests for your current password are a defining phishing signal — legitimate IT teams reset " +
      "passwords through their own portal or an identity-management system; they never need to see your " +
      "existing one. The sender domain here is also generic and does not match any real organization you " +
      "can verify.",
    keyLesson:
      "No legitimate organization will ever ask for your current password. Treat any request for " +
      "credentials — yours or an OTP — as phishing until verified through an official channel you contact yourself.",
  },
  {
    id: "p04",
    difficulty: "medium",
    category: "Fake invoice",
    sender: "Billing Department <invoices@cloudsync-pro.example>",
    subject: "Invoice #INV-20491 — RM 1,899.00 charged to your card",
    body:
      "Hello,\n\n" +
      "Your subscription has been renewed and your card ending in 4471 has been charged RM 1,899.00.\n\n" +
      "Invoice and receipt attached: Invoice_INV-20491.pdf\n\n" +
      "If you did not authorize this payment, cancel immediately by calling the number in the attached invoice.\n\n" +
      "Billing Department\nCloudSync Pro Services",
    links: [],
    isPhishing: true,
    redFlags: [
      "Unexpected charge designed to alarm you into acting quickly",
      "Asks you to open an attachment you did not request — the 'invoice' is described in text only and would be malicious in a real attack",
      "Redirects you to call a number found inside the attachment instead of verifying independently",
      "No account dashboard or verified contact channel offered",
    ],
    explanation:
      "Fake invoices work by provoking panic about money. In a real attack the attached 'invoice' would be " +
      "malware — this simulator describes it in text only and contains no actual file. The instruction to " +
      "call the number inside the attachment is part of the trap: the scammer controls that number. An " +
      "unexpected charge with an unexpected attachment is a strong warning combination.",
    keyLesson:
      "Never open attachments in unexpected billing emails, and never call a phone number provided inside " +
      "a suspicious document. Verify charges by logging into the service's official website yourself.",
  },
  {
    id: "p05",
    difficulty: "hard",
    category: "Convincing impersonation",
    sender: "Aisyah Rahman <aisyah.rahman@hr-payroll-update.example>",
    subject: "Updated salary account details — confirmation needed before Friday",
    body:
      "Hi,\n\n" +
      "I'm from HR and I'm processing this month's payroll changes. I noticed your salary account " +
      "details need to be reconfirmed before Friday's payroll run, otherwise your salary may be delayed.\n\n" +
      "Could you reply with your account number so I can update the records? I've also attached " +
      "the standard HR form (HR_Payroll_Update.docm) for you to complete.\n\n" +
      "Thanks,\nAisyah Rahman\nHR Department",
    links: [],
    isPhishing: true,
    redFlags: [
      "Salary redirection is a well-known payroll scam — payments would go to the scammer's account",
      "Requests an account number by reply email",
      "The attachment ends in .docm — a macro-enabled document that can run malicious code",
      "Friday payroll deadline creates urgency; signature gives no verifiable internal contact",
    ],
    explanation:
      "This impersonates an internal colleague, which makes it feel safe — but 'HR' asking you to reply " +
      "with your bank account number is a payroll redirection scam. The .docm attachment is macro-enabled " +
      "and dangerous in a real email; here it is described only. Urgency around payroll dates adds pressure " +
      "to skip verification.",
    keyLesson:
      "Even messages that appear to come from inside your organization must be verified through a channel " +
      "you already trust — walk over, or call the person on the number you already have. Never send account " +
      "details in reply to an email.",
  },
  {
    id: "p06",
    difficulty: "hard",
    category: "Delivery fee scam",
    sender: "SwiftParcel Express <tracking@swiftparcel-notify.example>",
    subject: "Package on hold — small customs fee required to resume delivery",
    body:
      "Delivery Notification\n\n" +
      "Your package (tracking SPX-88273MY) is being held at our sorting center because an unpaid " +
      "customs fee of RM 4.90 is required before delivery can resume.\n\n" +
      "Pay the fee securely here:\n" +
      "https://swiftparcel-notify.example/pay?ref=SPX-88273MY\n\n" +
      "Packages held for more than 3 days are returned to sender.\n\n" +
      "SwiftParcel Express — Delivering with care",
    links: ["https://swiftparcel-notify.example/pay?ref=SPX-88273MY"],
    isPhishing: true,
    redFlags: [
      "Small 'customs fee' for a package you may not be expecting",
      "Payment link on a domain that is not the courier's official site",
      "3-day deadline pressures you to pay without checking",
      "No order reference you can match to a real purchase",
    ],
    explanation:
      "Delivery-fee scams send plausible notifications with a tiny charge — small enough that many people " +
      "pay without thinking. The payment page captures card details. The courier's real site will let you " +
      "track the same reference number without any payment. If you were not expecting a package, that alone " +
      "is reason to be suspicious.",
    keyLesson:
      "Track deliveries by typing the courier's official website address yourself, using the tracking number " +
      "— never through a payment link in a message.",
  },
  {
    id: "p07",
    difficulty: "easy",
    category: "Legitimate comparison",
    sender: "Nadia Tan <nadia.tan@teamhub.example>",
    subject: "Meeting notes from today's sprint review",
    body:
      "Hi Ilham,\n\n" +
      "Here's a short summary of today's sprint review:\n\n" +
      "- Dashboard module: on track, demo on Thursday\n" +
      "- Design review moved to next Tuesday\n" +
      "- Please update your task board before end of week\n\n" +
      "Full notes are on our internal wiki — ping me if you need the link again.\n\n" +
      "Best,\nNadia",
    links: [],
    isPhishing: false,
    redFlags: [],
    explanation:
      "This email shows none of the common phishing signals: it comes from a colleague at the same domain " +
      "you already correspond with, it references specific work you both know about, it creates no urgency, " +
      "it asks for nothing sensitive, and it contains no links or attachments. It also shows that an email " +
      "being plain and unstyled is completely normal.",
    keyLesson:
      "Phishing is about combination of signals — impersonation, urgency, requests for sensitive data, " +
      "unexpected links or attachments. An ordinary email from a known colleague with none of these is " +
      "legitimate, even though it mentions other tools and documents.",
  },
  {
    id: "p08",
    difficulty: "medium",
    category: "Legitimate comparison",
    sender: "StreamFlix Support <no-reply@support.streamflix.example>",
    subject: "Your receipt from StreamFlix — February payment",
    body:
      "Hello Ilham,\n\n" +
      "Thanks for being a StreamFlix member. This is your payment receipt for February.\n\n" +
      "Amount: RM 45.00\nCard: Visa ending 4471\nNext billing date: 12 March\n\n" +
      "You can view your billing history anytime by logging in to your account and opening the " +
      "Billing section. We will never ask you to confirm payment details by replying to this email.\n\n" +
      "StreamFlix Support",
    links: [],
    isPhishing: false,
    redFlags: [],
    explanation:
      "This is what a genuine transactional receipt typically looks like: the sender domain matches the " +
      "service you actually use, the amount and card are consistent with your expectation, there is no " +
      "link to click — it directs you to log in to your account yourself — and it explicitly states the " +
      "company never asks for payment details by reply. Note that a legitimate email CAN contain money " +
      "and card references; the difference is that nothing here demands urgent action.",
    keyLesson:
      "Legitimate companies direct you to log in to your account rather than click links, and they do not " +
      "ask you to reply with sensitive details. A receipt that asks for nothing is normal; a charge notice " +
      "that demands immediate action is not.",
  },
  {
    id: "p09",
    difficulty: "hard",
    category: "Legitimate comparison",
    sender: "Zulfitri Aziz <zulfitri.aziz@vendor-partner-portal.example>",
    subject: "Quote for the office renovation project — review when convenient",
    body:
      "Hello Ilham,\n\n" +
      "As discussed in our call on Monday, I've prepared the quotation for the renovation project:\n\n" +
      "- Renovation works: RM 18,400\n- Timeline: 6 weeks from commencement\n- Validity: quote valid for 30 days\n\n" +
      "The full quotation document is available in our shared vendor portal — log in through the " +
      "portal address you already have and check the Documents section.\n\n" +
      "No rush; review it with your team and get back to me next week.\n\n" +
      "Regards,\nZulfitri Aziz\nAccount Manager",
    links: [],
    isPhishing: false,
    redFlags: [],
    explanation:
      "This email involves money, an external vendor and a document — three things that often appear in " +
      "phishing — yet it is legitimate: it references a phone call you actually had, it names a shared " +
      "project, it sets no deadline, it asks for no sensitive data, and it points you to a portal you " +
      "already use rather than a new link. Context you can independently verify is what separates " +
      "legitimate email from impersonation.",
    keyLesson:
      "Money and attachments alone do not make an email phishing. Verify the context: does it reference " +
      "something you can confirm happened, and does it route you through channels you already trust?",
  },
];
