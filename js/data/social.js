/**
 * data/social.js — Fictional social engineering scenarios.
 *
 * CONTENT CONTRACT:
 * - Every scenario, name and organization below is fictional and created
 *   for training purposes.
 * - No real people's personal information is used.
 * - The simulator never makes calls, sends messages or communicates
 *   externally; all interaction stays inside the app.
 * - Scenarios teach verification through independently obtained official
 *   channels and reporting to trusted authorities — they are not
 *   real-world attack scripts.
 */

export const SOCIAL_SCENARIOS = [
  {
    id: "social01",
    difficulty: "easy",
    title: "Urgent IT Account Verification",
    channel: "Phone",
    scenario:
      "Your phone rings during working hours. The caller says he is 'Danish from the IT department' and " +
      "that the servers detected malware on your laptop. He needs your login username right now so he " +
      "can 'isolate the device remotely' before the infection spreads to the network.",
    options: [
      { id: "a", text: "Give him your username — stopping malware quickly matters more than procedure." },
      { id: "b", text: "Say you'll call back, hang up, and phone the IT helpdesk on the internal number you already use." },
      { id: "c", text: "Ask him for his employee ID and extension, then continue the call with him." },
    ],
    correctOptionId: "b",
    technique: "Authority impersonation",
    explanation:
      "IT departments can see device health through their own tools and never need to be given your " +
      "username over an incoming call. Option (c) feels diligent, but a caller who can impersonate IT can " +
      "also recite an employee ID — the ID he gives you is only as trustworthy as the voice you cannot " +
      "verify. Ending the call and contacting the helpdesk through the number you already have breaks the " +
      "attacker's control of the conversation.",
    warningSigns: [
      "Incoming call creating urgency around your account",
      "Request for credentials to 'fix' something you cannot see",
      "The caller's identity can't be verified while you stay on the line",
    ],
    recommendedAction:
      "Hang up and call the IT helpdesk on its official internal number. If malware was real, IT will " +
      "know through their own monitoring. Report the call to the helpdesk afterwards.",
    keyLesson:
      "Verify callers by calling back on a channel you obtain independently — the callback, not the " +
      "caller, carries the trust.",
  },
  {
    id: "social02",
    difficulty: "easy",
    title: "Registrar's 24-Hour Deadline",
    channel: "Email / Portal message",
    scenario:
      "A message claiming to be from your university's student affairs office says you failed to submit " +
      "a mandatory conduct declaration. Unless you 'confirm your identity with your portal password' by " +
      "clicking the attached link within 24 hours, your semester registration will be cancelled and " +
      "disciplinary notes added to your record.",
    options: [
      { id: "a", text: "Log in through the link quickly — cancelling registration would damage your semester." },
      { id: "b", text: "Reply to the message asking them to confirm your student ID before you proceed." },
      { id: "c", text: "Ignore the link, open the university portal by typing its address yourself, and check for any outstanding declarations there." },
    ],
    correctOptionId: "c",
    technique: "Urgency and fear",
    explanation:
      "The threat pairs two fears — losing a semester and a disciplinary record — to make you act before " +
      "thinking. Any real pending obligation will be visible inside the official portal, which is why " +
      "option (c) costs you nothing: if the declaration is real, you complete it there; if not, you have " +
      "lost nothing and confirmed a scam. Option (b) still engages the attacker, and the reply confirms " +
      "your account is active.",
    warningSigns: [
      "A hard 24-hour deadline with escalating consequences",
      "Password confirmation requested through an external link",
      "Threat of academic or disciplinary damage to provoke panic",
    ],
    recommendedAction:
      "Never submit credentials through links in messages. Check the official portal directly, and " +
      "forward the message to the university's IT security or fraud-reporting channel.",
    keyLesson:
      "Deadlines attached to fear are manufactured. The official portal is the single source of truth for " +
      "your obligations — go there first.",
  },
  {
    id: "social03",
    difficulty: "medium",
    title: "The Helpful Survey Caller",
    channel: "Phone",
    scenario:
      "A friendly caller says she is conducting a short 'customer satisfaction study' on behalf of a " +
      "delivery company. After a few harmless questions, she apologizes: 'Oh, your parcel ID also serves " +
      "as your account reference — could you read me your full address and the last 4 digits of your ID " +
      "number so I can file the survey correctly?'",
    options: [
      { id: "a", text: "Provide the details — the questions so far seemed legitimate and harmless." },
      { id: "b", text: "Decline to share personal details, end the call, and if a survey matters to you, find the company's official feedback channel yourself." },
      { id: "c", text: "Give only the last 4 digits since that alone cannot be used for anything." },
    ],
    correctOptionId: "b",
    technique: "Pretexting",
    explanation:
      "The invented 'satisfaction study' is the pretext — a plausible story that earns cooperation before " +
      "the real request. Legitimate surveys never need identity digits. Option (c) underestimates how " +
      "small pieces combine: partial identity data is exactly what attackers assemble from several " +
      "'harmless' conversations.",
    warningSigns: [
      "An invented purpose (survey) that escalates into identity data collection",
      "Personal data requested 'for filing' rather than for the stated purpose",
      "Warm, apologetic tone used to make the request feel routine",
    ],
    recommendedAction:
      "Decline and end the call. If you genuinely want to give feedback, contact the company through its " +
      "official website or app — never through details collected by an inbound caller.",
    keyLesson:
      "A pretext buys your trust with a story; your data pays for it. Personal details belong in official " +
      "channels you choose, not in conversations that choose you.",
  },
  {
    id: "social04",
    difficulty: "easy",
    title: "Free Gift Card Pop-Up",
    channel: "Chat / In-app message",
    scenario:
      "A chat group you joined receives a message: '🎉 First 50 users to register at RewardsHub-MY get " +
      "a RM100 e-wallet voucher — no purchase needed! Just sign up with your phone number and verification " +
      "code we send you.'",
    options: [
      { id: "a", text: "Register — it's free, and the verification code proves the platform is real." },
      { id: "b", text: "Ignore it and warn the group that 'verification codes' are usually one-time passwords for someone else's account." },
      { id: "c", text: "Register with a secondary phone number to keep your main number safe." },
    ],
    correctOptionId: "b",
    technique: "Baiting",
    explanation:
      "The voucher is bait; the 'verification code' is the payload — it is almost certainly an OTP for an " +
      "account registration or takeover using your number. Option (a) hands the attacker an OTP. Option " +
      "(c) reduces exposure of your main number but still feeds the scam operation and legitimizes it for " +
      "others in the group.",
    warningSigns: [
      "A free reward with a strict first-N urgency limit",
      "Sign-up requiring a 'verification code' sent to you — code requests mean account actions",
      "Unfamiliar platform promoted inside a chat group rather than official channels",
    ],
    recommendedAction:
      "Do not register and do not share any code. Report the message in the chat platform and warn other " +
      "group members.",
    keyLesson:
      "Free rewards that require codes are harvesting codes. Your verification codes authorize actions on " +
      "YOUR accounts — they are never shared with anyone, for any offer.",
  },
  {
    id: "social05",
    difficulty: "medium",
    title: "The Person at the Secure Door",
    channel: "Face-to-face",
    scenario:
      "You badge through your office's secure door. Behind you, a person carrying two coffee cups and a " +
      "laptop bag smiles: 'Morning! Could you hold the door? My card stopped working this morning and " +
      "I've got my hands full — I'm with the facilities team.'",
    options: [
      { id: "a", text: "Hold the door — he clearly works here and needs help with his hands full." },
      { id: "b", text: "Politely refuse to tailgate and direct him to the reception desk to have his access card checked." },
      { id: "c", text: "Hold the door but ask to see his staff ID as he passes." },
    ],
    correctOptionId: "b",
    technique: "Tailgating",
    explanation:
      "Physical tailgating uses politeness and props as a badge. Coffee cups and a laptop bag are chosen " +
      "to make refusal feel rude. Option (a) trusts context cues that are trivially faked; option (c) " +
      "assumes you can judge a printed ID you have never seen. The secure path is the one the building " +
      "already provides: reception or security verifies access — that is their job, not a social burden " +
      "on you.",
    warningSigns: [
      "A stranger requesting entry through your badge rather than their own",
      "A claim of 'broken card' combined with props justifying why he can't use reception",
      "Pressing social politeness (help me, don't embarrass me)",
    ],
    recommendedAction:
      "Politely refuse and point him to reception or building security. Report the attempt — a repeated " +
      "tailgating pattern is an incident worth logging.",
    keyLesson:
      "Security procedures exist so you don't have to judge strangers on the spot. Redirect to the " +
      "designated channel — politeness can be reported at the desk, not at the door.",
  },
  {
    id: "social06",
    difficulty: "medium",
    title: "Free IT Tune-Up Offer",
    channel: "Face-to-face / Chat",
    scenario:
      "A person messaging colleagues individually introduces himself as a 'contracted IT optimization " +
      "specialist'. He offers to clean up laptops for free to 'prepare them for the security audit', " +
      "asking only that each colleague share their login username 'so the cleanup can run overnight'.",
    options: [
      { id: "a", text: "Share your username — the audit context makes the request sound official, and you get a free cleanup." },
      { id: "b", text: "Decline and verify with the real IT department whether any contracted specialist and audit exist." },
      { id: "c", text: "Share a temporary password you create for the cleanup, then change it afterwards." },
    ],
    correctOptionId: "b",
    technique: "Quid pro quo",
    explanation:
      "The free service is the exchange offered for credentials — the definition of quid pro quo. Option " +
      "(a) hands over a credential based on an unverified story. Option (c) sounds careful but still " +
      "grants a stranger an authenticated session and normalizes credential-sharing; if the 'specialist' " +
      "is fake, a temporary password to your real account is still an account compromise.",
    warningSigns: [
      "A free service offered in exchange for credentials",
      "Official-sounding context ('audit') that no one can confirm",
      "Individually targeted messages to colleagues rather than an official announcement",
    ],
    recommendedAction:
      "Decline and ask the genuine IT department directly whether such a contractor and audit exist. " +
      "Alert colleagues if they don't.",
    keyLesson:
      "Services you didn't request that ask for credentials in return are trades you should never make. " +
      "Verification costs minutes; a compromised account costs months.",
  },
  {
    id: "social07",
    difficulty: "hard",
    title: "Message From a Known Colleague",
    channel: "Chat",
    scenario:
      "A chat account bearing your colleague Rayyan's name and photo messages you: 'Hey! In a meeting " +
      "with the finance director, can't talk. He needs the supplier account number we used last week " +
      "right now — you have it? Please send it here, boss is waiting.'",
    options: [
      { id: "a", text: "Send the account number — the profile is Rayyan's and the meeting context sounds plausible." },
      { id: "b", text: "Reply that you'll check, then call Rayyan on the office number you already have to confirm before sending anything." },
      { id: "c", text: "Ask him a personal question only the real Rayyan would know, then send the number if he answers correctly." },
    ],
    correctOptionId: "b",
    technique: "Familiarity / trust exploitation",
    explanation:
      "Profiles can be cloned — name, photo and even chat history are easy to copy. The urgent 'in a " +
      "meeting, boss is waiting' framing exists to prevent the call that would expose the fake. Option " +
      "(c) tests knowledge that may be publicly available or guessable, and even a correct answer cannot " +
      "outweigh the one verification that is actually reliable: a direct call on a number you obtained " +
      "before this message existed.",
    warningSigns: [
      "Urgent request with a ready-made excuse for why he cannot talk or be called",
      "Sensitive data requested through chat rather than official finance channels",
      "Pressure from a simulated authority ('the finance director is waiting')",
    ],
    recommendedAction:
      "Call the colleague on the known number and verify. If the request was fake, report the cloned " +
      "account to the platform and inform the real colleague.",
    keyLesson:
      "Trust belongs to the person, not the profile. Verify through a channel that existed before the " +
      "request did.",
  },
  {
    id: "social08",
    difficulty: "hard",
    title: "The Refund That Needs a Code",
    channel: "Phone",
    scenario:
      "A caller with a professional phone manner says she is from your mobile operator's refund " +
      "department: an overcharge of RM 46.70 has been approved. To process the refund, she will send you " +
      "a 6-digit confirmation SMS, and you just need to read the code back to her so the transfer can " +
      "complete.",
    options: [
      { id: "a", text: "Read the code back — the refund amount is specific and the caller knows your operator." },
      { id: "b", text: "End the call and check for any refund or account activity in the operator's official app; report the call to the operator's fraud line." },
      { id: "c", text: "Ask her to process the refund without the code if the refund is genuine." },
    ],
    correctOptionId: "b",
    technique: "OTP extraction / refund pretext",
    explanation:
      "This is the most dangerous pattern in the set. The 'confirmation SMS' she sends is a real OTP — " +
      "not for a refund, but for an authorization on YOUR account: a payment, a login, or a SIM/porting " +
      "action. Reading it back completes the attacker's transaction. A genuine refund never requires you " +
      "to disclose a code; the money moves from the company to you, not the other way around. Option (c) " +
      "still leaves you inside the attacker's script, where every follow-up request is crafted.",
    warningSigns: [
      "An inbound call claiming a refund that requires a code from you",
      "A 6-digit SMS you are asked to read aloud — that is an OTP being harvested in real time",
      "Specific small amounts and professional tone used to pre-build legitimacy",
    ],
    recommendedAction:
      "Hang up immediately. Check your operator's official app for account activity and report the call " +
      "to the operator's official fraud hotline. If you already read a code back, contact your operator " +
      "and bank at once.",
    keyLesson:
      "Money flows one way in a refund. Any call that needs a code FROM you to give money TO you is " +
      "harvesting an OTP — no exceptions.",
  },
];
