/**
 * data/quiz.js — Cyber awareness quiz questions.
 *
 * CONTENT CONTRACT:
 * - All questions are educational and defensive; no operational attack
 *   instructions, real malicious URLs or credential collection.
 * - Four options per question, exactly one correct, no trick questions.
 * - Questions assess the concepts taught in the four simulator modules.
 */

export const QUIZ_QUESTIONS = [
  /* ---------- A. Phishing Awareness (4) ---------- */
  {
    id: "quiz01",
    category: "Phishing Awareness",
    difficulty: "easy",
    question: "An email says your account will be 'permanently suspended in 24 hours' unless you verify through a link. What is the most reliable first step to check whether it is genuine?",
    options: [
      { id: "a", text: "Click the link but close the tab immediately if it looks wrong" },
      { id: "b", text: "Open the company's official website by typing its address yourself and check your account there" },
      { id: "c", text: "Reply to the email asking whether it is genuine" },
      { id: "d", text: "Forward the email to a friend to see whether they got one too" },
    ],
    correctOptionId: "b",
    explanation:
      "Verification happens on the official site, reached by typing the address yourself — never through " +
      "the link in the message. Clicking (even cautiously) exposes you to harvest pages, replying confirms " +
      "your account is active, and a friend's experience proves nothing about your email.",
  },
  {
    id: "quiz02",
    category: "Phishing Awareness",
    difficulty: "easy",
    question: "Which of these is a common sign of phishing in an email's sender address?",
    options: [
      { id: "a", text: "A domain with a subtle misspelling, such as a digit replacing a similar-looking letter" },
      { id: "b", text: "The email arrives during office hours" },
      { id: "c", text: "The email has a company logo in the footer" },
      { id: "d", text: "The email is written in formal language" },
    ],
    correctOptionId: "a",
    explanation:
      "Typosquatting — like 'm1crosoft' with a digit 1 — is a hallmark of impersonation. Timing, logos and " +
      "formal tone prove nothing: logos are copied, scammers write formally, and mail arrives at any hour.",
  },
  {
    id: "quiz03",
    category: "Phishing Awareness",
    difficulty: "medium",
    question: "An unexpected billing email carries an attachment named 'Invoice_20491.pdf' and asks you to call the phone number printed inside it. Why is this pattern dangerous?",
    options: [
      { id: "a", text: "PDF files always contain viruses, so every attachment is malware" },
      { id: "b", text: "The unexpected attachment could be malicious, and the phone number inside it is controlled by the sender" },
      { id: "c", text: "Invoices must never be sent by email under any circumstances" },
      { id: "d", text: "Calling any phone number from an email is illegal" },
    ],
    correctOptionId: "b",
    explanation:
      "The danger is the combination: an attachment you never requested (possible malware) plus a contact " +
      "number that the attacker controls, closing the trap. The other options are overstatements — " +
      "attachments are sometimes legitimate, invoices are emailed every day, and calling a number is not " +
      "illegal, just risky when the number comes from a suspicious source.",
  },
  {
    id: "quiz04",
    category: "Phishing Awareness",
    difficulty: "medium",
    question: "You receive an email that appears to be from an internal HR colleague asking you to reply with your bank account number for a 'payroll update'. What is the safest response?",
    options: [
      { id: "a", text: "Send the number — internal colleagues already have access to HR systems anyway" },
      { id: "b", text: "Verify with that colleague through a channel you already trust (walk over, or call the number you have) before sending anything" },
      { id: "c", text: "Send the number but remove the last two digits for safety" },
      { id: "d", text: "Reply asking them to send their employee ID first" },
    ],
    correctOptionId: "b",
    explanation:
      "Salary redirection scams impersonate internal staff, and option (d)'s ID check is trivially faked by " +
      "the impersonator. Verification must use a channel that existed before the request — your saved " +
      "number or face-to-face contact. Partial data (c) is still sensitive data.",
  },

  /* ---------- B. SMS and Messaging Scams (4) ---------- */
  {
    id: "quiz05",
    category: "SMS & Messaging Scams",
    difficulty: "easy",
    question: "An SMS says your parcel is held for an unpaid RM 3.50 'customs fee' and gives a payment link. You were not expecting any parcel. What should you do?",
    options: [
      { id: "a", text: "Pay it — such a small amount is not worth worrying about" },
      { id: "b", text: "Ignore the link, and if you genuinely expect a parcel, track it on the courier's official website that you type yourself" },
      { id: "c", text: "Click the link to see whether the courier looks legitimate" },
      { id: "d", text: "Reply to the SMS asking for an alternative payment method" },
    ],
    correctOptionId: "b",
    explanation:
      "Small fees are the bait precisely because paying feels easier than checking. The link harvests card " +
      "details. Real courier tracking works from the official site using your tracking number — and if you " +
      "expect no parcel, there is nothing to pay for.",
  },
  {
    id: "quiz06",
    category: "SMS & Messaging Scams",
    difficulty: "medium",
    question: "A WhatsApp message from an unsaved number claims to be your mother, saying her phone was lost and asking you to transfer RM 800 urgently to a new account. What is the defining safe action?",
    options: [
      { id: "a", text: "Transfer a smaller amount first to test the account" },
      { id: "b", text: "Ask the sender a personal question only your mother would know" },
      { id: "c", text: "Call your mother's existing, saved number to verify before moving any money" },
      { id: "d", text: "Transfer the money and recover it later from the bank" },
    ],
    correctOptionId: "c",
    explanation:
      "Verification must use a channel that existed before the message: your mother's saved number. " +
      "Personal questions (b) can be guessed or researched, partial transfers (a) still fund the scammer, " +
      "and irreversible transfers are rarely recoverable (d).",
  },
  {
    id: "quiz07",
    category: "SMS & Messaging Scams",
    difficulty: "easy",
    question: "Who is legitimately allowed to ask you for the OTP or TAC code sent to your phone?",
    options: [
      { id: "a", text: "Bank staff calling to verify a transaction" },
      { id: "b", text: "Your company's finance department processing a reimbursement" },
      { id: "c", text: "Nobody — one-time codes are never shared with any person or organization" },
      { id: "d", text: "Customer service agents of any platform you have an account with" },
    ],
    correctOptionId: "c",
    explanation:
      "OTPs and TAC codes authorize actions on YOUR accounts. No legitimate bank, employer or support " +
      "agent ever needs them spoken, typed or forwarded — requests for them are attacks, in every case.",
  },
  {
    id: "quiz08",
    category: "SMS & Messaging Scams",
    difficulty: "hard",
    question: "Which statement about unsolicited messages is most accurate?",
    options: [
      { id: "a", text: "Every message from an unknown number is a scam" },
      { id: "b", text: "A message is suspicious when it presses you for money, codes, credentials or secrecy — regardless of tone" },
      { id: "c", text: "Messages with professional grammar are almost always genuine" },
      { id: "d", text: "Only messages containing links can be dangerous" },
    ],
    correctOptionId: "b",
    explanation:
      "The request defines the risk, not the sender's existence, the writing quality or the presence of a " +
      "link. Scammers vary tone from friendly to threatening; links are one tool among many (money " +
      "requests, document demands, secrecy pressure).",
  },

  /* ---------- C. Suspicious Links (4) ---------- */
  {
    id: "quiz09",
    category: "Suspicious Links",
    difficulty: "medium",
    question: "In the URL 'https://bank.com.secure-login-check.example/session', which part is the registered domain that identifies who owns the address?",
    options: [
      { id: "a", text: "bank.com" },
      { id: "b", text: "secure-login-check" },
      { id: "c", text: "secure-login-check.example" },
      { id: "d", text: "https" },
    ],
    correctOptionId: "c",
    explanation:
      "The registered domain is the two labels immediately before the first single slash: here " +
      "'secure-login-check.example'. 'bank.com' is merely a subdomain label the owner of that domain chose " +
      "to name — the link has nothing to do with any bank.",
  },
  {
    id: "quiz10",
    category: "Suspicious Links",
    difficulty: "medium",
    question: "A site shows a padlock and uses HTTPS. What does the padlock actually prove?",
    options: [
      { id: "a", text: "The site is trustworthy and belongs to the organization it claims" },
      { id: "b", text: "The connection is encrypted between you and whatever site really owns that domain" },
      { id: "c", text: "The site has passed a security audit" },
      { id: "d", text: "The site cannot be a phishing page" },
    ],
    correctOptionId: "b",
    explanation:
      "HTTPS encrypts traffic — it says nothing about who owns the site or whether they are honest. " +
      "Phishing pages get certificates for their own (fake) domains all the time. Encryption is a " +
      "transport property, not a trust endorsement.",
  },
  {
    id: "quiz11",
    category: "Suspicious Links",
    difficulty: "easy",
    question: "A message urges you to click a shortened URL (like a random-character link) with no explanation. Why do scammers favor shorteners?",
    options: [
      { id: "a", text: "Short links load faster on mobile networks" },
      { id: "b", text: "They hide the true destination so you cannot inspect the real domain before clicking" },
      { id: "c", text: "Short links bypass email spam filters entirely" },
      { id: "d", text: "Shortened URLs are more memorable for victims" },
    ],
    correctOptionId: "b",
    explanation:
      "The entire value of a shortener to an attacker is concealment: your main defense — reading the " +
      "actual domain — is removed. Speed and memorability are irrelevant, and spam filters still catch " +
      "plenty of short links.",
  },
  {
    id: "quiz12",
    category: "Suspicious Links",
    difficulty: "hard",
    question: "Which URL pattern is suspicious even though it contains a well-known brand name?",
    options: [
      { id: "a", text: "https://shop.megastore.example/deals?utm_source=newsletter" },
      { id: "b", text: "https://www.megastore.example/help/returns" },
      { id: "c", text: "http://198.51.100.77/reset-password?user=8837" },
      { id: "d", text: "https://docs.megastore.example/getting-started" },
    ],
    correctOptionId: "c",
    explanation:
      "A bare IP address for a password reset is a classic harvest pattern — no legitimate service sends " +
      "credential pages from raw IPs. Option (a) has marketing parameters on a real brand domain (normal " +
      "analytics), and (b) and (d) are coherent pages on the brand's own domain with HTTPS.",
  },

  /* ---------- D. Social Engineering (4) ---------- */
  {
    id: "quiz13",
    category: "Social Engineering",
    difficulty: "easy",
    question: "A caller claiming to be from IT says he must 'isolate your infected laptop' and needs your username now. What makes verification effective here?",
    options: [
      { id: "a", text: "Asking the caller for his employee ID and continuing the call" },
      { id: "b", text: "Listening for background office sounds to confirm he is really at the office" },
      { id: "c", text: "Hanging up and calling the IT helpdesk on the internal number you already have" },
      { id: "d", text: "Giving only partial information until he proves his story" },
    ],
    correctOptionId: "c",
    explanation:
      "Only the callback through an independently known channel breaks the attacker's control of the " +
      "conversation. Employee IDs can be recited, background sounds can be faked or simply real (some " +
      "scams run from actual offices), and partial disclosure still leaks data.",
  },
  {
    id: "quiz14",
    category: "Social Engineering",
    difficulty: "medium",
    question: "Someone with two coffee cups asks you to hold the secure door because 'his card stopped working'. What is the correct handling of this tailgating attempt?",
    options: [
      { id: "a", text: "Hold the door — refusing would be rude and he probably works there" },
      { id: "b", text: "Politely refuse and direct him to reception or security, then report the attempt" },
      { id: "c", text: "Hold the door but ask to see his staff badge as he passes" },
      { id: "d", text: "Refuse entry permanently and escalate to the police immediately" },
    ],
    correctOptionId: "b",
    explanation:
      "The designated channel — reception or security — exists precisely so you never have to judge " +
      "strangers at the door. Props are chosen to exploit politeness; badge checks by you (c) rely on " +
      "documents you cannot verify. Reporting builds the pattern record, while (d) over-escalates a " +
      "routine security event.",
  },
  {
    id: "quiz15",
    category: "Social Engineering",
    difficulty: "medium",
    question: "A 'contracted IT specialist' offers a free laptop cleanup but needs your login 'so the cleanup can run overnight'. This technique is best described as:",
    options: [
      { id: "a", text: "Baiting — the free software itself is the malicious payload" },
      { id: "b", text: "Quid pro quo — a service is offered in exchange for credentials or access" },
      { id: "c", text: "Tailgating — unauthorized physical access to your device" },
      { id: "d", text: "Pretexting with no exchange involved" },
    ],
    correctOptionId: "b",
    explanation:
      "Quid pro quo is exactly this trade: something desirable (a free service) offered in return for " +
      "access or credentials. Baiting trades on curiosity (a malicious file or device), tailgating is " +
      "physical door-following, and here there IS an exchange requested — which rules out (d).",
  },
  {
    id: "quiz16",
    category: "Social Engineering",
    difficulty: "hard",
    question: "A caller says a RM 46.70 refund has been approved and asks you to read back the 6-digit code she just SMS-ed you. What has actually happened?",
    options: [
      { id: "a", text: "The operator is verifying your identity before a genuine refund" },
      { id: "b", text: "She is harvesting an OTP in real time to authorize an action on your account" },
      { id: "c", text: "The code confirms the refund amount before transfer" },
      { id: "d", text: "The code is a customer satisfaction survey token" },
    ],
    correctOptionId: "b",
    explanation:
      "Codes sent to your phone authorize actions on YOUR accounts — payments, logins, or SIM changes. " +
      "Reading one back completes the attacker's transaction. Genuine refunds move money TO you and never " +
      "require any code from you; the specific small amount and professional tone exist to pre-build trust.",
  },
];
