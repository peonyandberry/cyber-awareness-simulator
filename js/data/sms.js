/**
 * data/sms.js — Fictional SMS & WhatsApp scam scenarios.
 *
 * CONTENT CONTRACT:
 * - Every name, number, organization and conversation below is entirely
 *   fictional and created for training purposes.
 * - No real bank names are endorsed and no real phone numbers are used.
 * - URLs use reserved .example domains; they are displayed as plain text,
 *   never clickable, and never visited or fetched.
 * - The simulator never sends messages or connects to any messaging service.
 */

export const SMS_SCAMS = [
  {
    id: "sms01",
    difficulty: "easy",
    platform: "SMS",
    contact: "+60 3-9000 1234 (unrecognized number)",
    messages: [
      { from: "them", text: "Your parcel #[DX-77812] is held at our warehouse. An unpaid delivery fee of RM 3.50 is required. Pay now to resume delivery: swift-parcel-fees.example/pay", time: "9:41 AM" },
      { from: "them", text: "Unpaid parcels are destroyed after 48 hours!", time: "9:41 AM" },
    ],
    isScam: true,
    redFlags: [
      "Small 'delivery fee' for a parcel you were not expecting",
      "Payment link is not the courier's official domain",
      "48-hour destruction threat creates pressure",
    ],
    explanation:
      "Delivery-fee scams count on the tiny amount (RM 3.50) making you pay without thinking. The link " +
      "leads to a card-harvesting page. A real courier lets you track the reference number on its official " +
      "site — and a genuine delivery problem never threatens to destroy your parcel within 48 hours.",
    keyLesson:
      "If you were not expecting a parcel, don't pay any fee. Track deliveries by typing the courier's " +
      "official website address yourself, never through a link in a message.",
  },
  {
    id: "sms02",
    difficulty: "easy",
    platform: "WhatsApp",
    contact: "Mama (new contact — number not saved)",
    messages: [
      { from: "them", text: "Hello dear, this is your mother. I lost my phone and this is my new number.", time: "8:02 AM" },
      { from: "them", text: "I am in a difficult situation. Can you transfer RM 800 to this account now? I will explain later. Please don't tell anyone.", time: "8:04 AM" },
    ],
    isScam: true,
    redFlags: [
      "'New number' from a claimed family member is the classic impersonation opening",
      "Urgent money request with a promise to 'explain later'",
      "Asks for secrecy so you cannot check with the real person",
      "You can verify with one phone call to the old, saved number",
    ],
    explanation:
      "Family impersonation scams rely on emotion and urgency replacing verification. A lost phone is " +
      "plausible — which is exactly why it's used. The request for secrecy is the strongest sign: no " +
      "genuine family member needs you to hide a money transfer from the rest of the family.",
    keyLesson:
      "Before transferring money to any 'family member' on a new number, call the old saved number or " +
      "verify through another trusted channel. A real emergency survives a verification call; a scam doesn't.",
  },
  {
    id: "sms03",
    difficulty: "medium",
    platform: "SMS",
    contact: "+60 12-8000 5521 (unrecognized number)",
    messages: [
      { from: "them", text: "[BankSecure Alerts] Your online banking access has been LOCKED due to suspicious activity. Case #BS-4471.", time: "2:15 PM" },
      { from: "them", text: "To unlock, verify your identity at: banksecure-login-verify.example/unlock", time: "2:15 PM" },
      { from: "them", text: "Failure to verify within 12 hours will close your account permanently.", time: "2:17 PM" },
    ],
    isScam: true,
    redFlags: [
      "Sender is an unrecognized number, not your bank's official SMS sender ID",
      "Verification link on a look-alike domain, not your bank's site",
      "12-hour account-closure ultimatum manufactures panic",
      "You can always check your real banking status by opening the bank's official app yourself",
    ],
    explanation:
      "Fake banking alerts work because account security feels too important to ignore. But banks do not " +
      "send unlock links by SMS from unrecognized numbers, and they do not close accounts on a 12-hour " +
      "countdown. The verification page would capture your username, password and possibly an OTP.",
    keyLesson:
      "Treat any banking 'alert' with a link as unverified. Open your bank's official app or type its " +
      "address yourself to check your account — and never enter credentials or OTPs through a link from a message.",
  },
  {
    id: "sms04",
    difficulty: "medium",
    platform: "WhatsApp",
    contact: "Offers Hub MY (business account, unverified)",
    messages: [
      { from: "them", text: "🎉 CONGRATULATIONS! Your number was randomly selected in the ShopeeX Mega Giveaway! You won RM 5,000 shopping credit!", time: "11:30 AM" },
      { from: "them", text: "To claim, click within 6 hours: shopeex-claims.example/winner and pay the RM 20 processing fee.", time: "11:30 AM" },
      { from: "them", text: "Unclaimed prizes will be donated to charity. Don't miss out!", time: "11:32 AM" },
    ],
    isScam: true,
    redFlags: [
      "You cannot win a giveaway you never entered",
      "A real prize never requires an upfront 'processing fee'",
      "6-hour countdown and 'don't miss out' pressure tactics",
      "Unverified business account imitating a well-known brand name",
    ],
    explanation:
      "This combines a fake brand, an impossible win and a fee request. Giveaway scams always flip the " +
      "logic of prizes: instead of money arriving, money is requested — as a 'fee', 'tax' or 'processing " +
      "charge'. No legitimate promotion asks winners to pay to receive a prize.",
    keyLesson:
      "Never pay any fee to claim a prize. If you didn't enter a giveaway, you can't win it — delete the message.",
  },
  {
    id: "sms05",
    difficulty: "hard",
    platform: "SMS",
    contact: "+60 11-7000 9834 (unrecognized number)",
    messages: [
      { from: "them", text: "This is Officer Farid from the Parcel Enforcement Unit. A package addressed to you contains undeclared goods and is under investigation.", time: "10:05 AM" },
      { from: "them", text: "This is now a legal matter. To avoid a court case, you must cooperate immediately.", time: "10:06 AM" },
      { from: "them", text: "Do not discuss this case with anyone. Transfer the RM 2,300 'clearance bond' to the government account below within 3 hours or an arrest warrant will be issued.", time: "10:08 AM" },
    ],
    isScam: true,
    redFlags: [
      "Real authorities never demand payment by transfer to avoid arrest",
      "'Do not discuss with anyone' isolates you from people who would spot the scam",
      "Arrest-warrant threat over an unpaid 'bond' is pure intimidation",
      "3-hour deadline plus secrecy is the signature of authority impersonation",
    ],
    explanation:
      "Authority impersonation weaponizes fear and embarrassment. Real enforcement agencies do not collect " +
      "money through personal transfers, do not operate over WhatsApp-style SMS, and do not issue arrest " +
      "warrants with a 3-hour countdown for a 'clearance bond'. The secrecy instruction exists to stop you " +
      "from verifying with family or the agency's official hotline.",
    keyLesson:
      "No genuine authority demands immediate payment by transfer or forbids you from talking to others. " +
      "Hang up, find the agency's official number independently, and report the message.",
  },
  {
    id: "sms06",
    difficulty: "hard",
    platform: "WhatsApp",
    contact: " Accounts Team (saved group contact)",
    messages: [
      { from: "them", text: "Hi, this is Farah from Accounts. I've sent your salary slip for March.", time: "4:45 PM" },
      { from: "them", text: "Also, the director asked me to collect your e-wallet top-up receipt — the company reimburse policy changed this month. Can you send your TAC code so we can verify the reimbursement to your wallet?", time: "4:47 PM" },
    ],
    isScam: true,
    redFlags: [
      "Asks for your TAC (transaction authorization code) — that is an OTP that authorizes money leaving YOUR account",
      "The plausible salary-slip opener builds trust before the real request",
      "A 'policy change' pressing you to share a code with a colleague is never legitimate",
      "Requests for OTPs/TAC codes come from attackers, never from real employers or banks",
    ],
    explanation:
      "This scam opens with something believable and routine before asking for the real target: a " +
      "transaction authorization code, which is an OTP. Whoever has your TAC can move money out of your " +
      "account. No employer, bank or platform ever needs your OTP for any purpose — receiving it is the " +
      "goal, not verification.",
    keyLesson:
      "Never share OTPs, TAC codes or passwords with anyone — including colleagues, family or 'support " +
      "agents'. A legitimate process never requires your one-time codes.",
  },
  {
    id: "sms07",
    difficulty: "easy",
    platform: "SMS",
    contact: "+60 3-2000 4455 (recognized courier sender ID)",
    messages: [
      { from: "them", text: "Your parcel [NX-33021] was delivered at 3:20 PM and left with the building guard as instructed. Reply HELP for assistance or track on our official site.", time: "3:25 PM" },
    ],
    isScam: false,
    redFlags: [],
    explanation:
      "This is a routine delivery notification: it announces a completed delivery rather than demanding a " +
      "payment, it references a delivery you can confirm physically (the guard has your parcel), it asks " +
      "for no money, no credentials and no click. Not every unsolicited message is a scam — a delivery " +
      "confirmation you can verify in the real world is normal.",
    keyLesson:
      "Judge messages by their requests, not their existence. A notification that asks for nothing and " +
      "matches something you can verify (a parcel you ordered) is legitimate.",
  },
  {
    id: "sms08",
    difficulty: "medium",
    platform: "WhatsApp",
    contact: "Wai Ling (saved contact)",
    messages: [
      { from: "them", text: "Hi Ilham! Are we still meeting for lunch tomorrow at 12.30pm? I'll book the same place as last time.", time: "7:15 PM" },
      { from: "them", text: "Also I found that article you mentioned last week — I'll bring a printed copy.", time: "7:16 PM" },
    ],
    isScam: false,
    redFlags: [],
    explanation:
      "A normal message from a saved contact: it references shared history you can verify (lunch plans, a " +
      "conversation you had), it comes from the number you already know, and it requests nothing — no " +
      "money, no codes, no links, no urgency. Ordinary conversation is exactly what legitimate messaging looks like.",
    keyLesson:
      "Context you can independently confirm — a saved number, shared plans, no requests — is the " +
      "signature of a genuine message. Scams push; friends converse.",
  },
  {
    id: "sms09",
    difficulty: "hard",
    platform: "SMS",
    contact: "+60 12-6000 2210 (unrecognized number)",
    messages: [
      { from: "them", text: "Hello, I am Dr. Lim from Medivest Clinic confirming your teleconsultation appointment tomorrow at 10 AM.", time: "5:00 PM" },
      { from: "them", text: "Please pay the RM 60 consultation deposit at medivest-portal.example/deposit to secure your slot. Reply STOP to cancel.", time: "5:01 PM" },
    ],
    isScam: true,
    redFlags: [
      "Unsolicited 'confirmation' for an appointment you never booked",
      "Deposit request through a link on an unfamiliar domain",
      "Real clinics confirm bookings through their own portal or counter, not SMS payment links",
      "The plausible professional tone lowers your guard — the request is the tell",
    ],
    explanation:
      "This is the hardest kind: polished, plausible and calm. The giveaway is the request itself — an " +
      "unexpected payment link for an appointment you never made. A real clinic payment request can be " +
      "verified by calling the clinic on the number printed on your appointment card or their official site.",
    keyLesson:
      "Well-written scams exist; tone is not evidence. Verify any payment request by contacting the " +
      "organization through a channel you already trust — never the link in the message.",
  },
];
