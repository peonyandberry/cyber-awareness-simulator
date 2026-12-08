/**
 * data/links.js — Fictional URL scenarios for link analysis.
 *
 * CONTENT CONTRACT:
 * - Every URL below is fictional and created for training purposes only.
 * - Domains use reserved example TLDs (.example / .invalid) or clearly
 *   fictional names so no address can resolve to a real site.
 * - URLs are displayed as plain text: never clickable, never opened,
 *   never fetched by the simulator.
 * - No real phishing URLs, malware hosts or compromised sites are used.
 */

export const LINK_SCENARIOS = [
  {
    id: "link01",
    difficulty: "easy",
    url: "http://m1crosoft-support.example/verify?id=883712",
    isSuspicious: true,
    category: "Typosquatting",
    redFlags: [
      "Domain misspells the brand: 'm1crosoft' uses the digit 1 for the letter i",
      "Uses http:// instead of https://",
      "Verification request path with an ID parameter — classic credential-harvest shape",
    ],
    explanation:
      "The hostname reads like a Microsoft support page, but the domain is not microsoft.com — the digit " +
      "'1' replacing 'i' is typosquatting, counting on quick reading. The http:// protocol also means no " +
      "transport encryption. Always read the domain character by character before trusting a link.",
    keyLesson:
      "Read domains slowly — look-alike characters (1/i, 0/O, rn/m) are the oldest trick in phishing. " +
      "The real brand domain is the one you already know, not the one in the message.",
  },
  {
    id: "link02",
    difficulty: "easy",
    url: "https://paypal.com.verify-account-8371.example/login",
    isSuspicious: true,
    category: "Misleading subdomain",
    redFlags: [
      "'paypal.com' appears at the START, but it is only a subdomain — the real domain is verify-account-8371.example",
      "The actual domain has nothing to do with PayPal",
      "A /login path invites credential entry",
    ],
    explanation:
      "This is the most effective trick in the dataset. Everything before the FIRST single slash after the " +
      "domain is the hostname, and the hostname's true identity is its LAST two labels: here " +
      "'verify-account-8371.example'. The 'paypal.com' prefix is merely a subdomain the attacker named — " +
      "anyone can create 'yourbank.com.evil.example'. HTTPS does not help: the certificate genuinely " +
      "belongs to the attacker's domain.",
    keyLesson:
      "The real domain is the part just before the first single slash — read it from right to left. " +
      "'brand.com.anything-else' is ALWAYS the anything-else domain, never the brand.",
  },
  {
    id: "link03",
    difficulty: "medium",
    url: "https://bit-ly-shortlinks.example/ax91kz",
    isSuspicious: true,
    category: "URL shortener",
    redFlags: [
      "A shortener hides the true destination — you cannot see where the link goes before clicking",
      "Random 6-character code gives no information about the target",
      "Shorteners are heavily abused to smuggle users past suspicion",
    ],
    explanation:
      "Shortener links are not always malicious — companies and friends use them legitimately — but they " +
      "hide the destination, which removes your main defense: reading the real domain first. A shortener " +
      "received inside an unexpected urgent message is a strong warning sign. Expansion services exist, " +
      "but the safest habit is simply not opening unexplained short links.",
    keyLesson:
      "A short link means you cannot verify the destination. If the message pressure you to click " +
      "'right now', that pressure is the reason the link is hidden. Ask the sender through another channel, " +
      "or find the destination yourself.",
  },
  {
    id: "link04",
    difficulty: "medium",
    url: "http://198.51.100.77/reset-password?user=ilham&token=b7231",
    isSuspicious: true,
    category: "IP-address URL",
    redFlags: [
      "A bare IP address instead of a domain name — no organization hosts its public login pages this way",
      "http:// with a password-reset path and embedded user/token parameters",
      "198.51.100.x is a documentation-range address used here as a fictional stand-in",
    ],
    explanation:
      "Legitimate services always use domain names for password resets — the address book of the web is " +
      "built on names, and a bare IP means whoever controls that server can change what it serves without " +
      "any name to verify. Combined with a reset-password path and tokens in the query string, this is a " +
      "textbook credential-harvest link.",
    keyLesson:
      "Never enter credentials through an IP-address link. Real password resets come from the service's " +
      "own domain — and it is safer to open the service's site yourself than to use the link at all.",
  },
  {
    id: "link05",
    difficulty: "medium",
    url: "https://streamflix-specials.example/offer.php?ref=mail&uid=88371&clickid=/tracking/",
    isSuspicious: true,
    category: "Suspicious path and parameters",
    redFlags: [
      "A path that embeds '/tracking/' as a clickid — the link's purpose is to log your click",
      "Multiple redirect-style parameters (ref, uid, clickid) chained in one URL",
      "An offer page reached through an unsolicited message rather than the service itself",
    ],
    explanation:
      "Tracking parameters are normal in marketing — but a stack of ref/uid/clickid parameters on an " +
      "unsolicited 'special offer' page means each click is being recorded and possibly redirected through " +
      "intermediaries you cannot see. Combined with an unfamiliar domain for a service you may use, the " +
      "safe route is to browse offers inside the official app or site instead.",
    keyLesson:
      "Chains of tracking and redirect parameters mean intermediaries control your journey. Go to offers " +
      "through the official site or app directly rather than through links in messages.",
  },
  {
    id: "link06",
    difficulty: "hard",
    url: "https://d1mgK8s-notary-certification.example/verify-documents",
    isSuspicious: true,
    category: "Lookalike character domain",
    redFlags: [
      "The domain mixes uppercase 'K' into an otherwise lowercase name to look official",
      "Combines trustworthy-sounding words (notary, certification) that no single real domain holds",
      "'verify-documents' path targets people handling official paperwork",
    ],
    explanation:
      "This domain borrows authority from vocabulary rather than from a real brand: 'notary' and " +
      "'certification' sound institutional, and the odd capitalization slips past quick reading. Attackers " +
      "target context — people expecting document verification are primed to trust any page that mentions it.",
    keyLesson:
      "Official-sounding words in a domain prove nothing. Trust comes from the organization's real address, " +
      "which you already know or can find independently — not from vocabulary in a link.",
  },
  {
    id: "link07",
    difficulty: "hard",
    url: "https://secure-login.bank-negative4.example-session.example/session/new",
    isSuspicious: true,
    category: "Deceptive multi-label domain",
    redFlags: [
      "The true domain is 'example-session.example' — everything before it ('secure-login.bank-negative4') is just subdomain labels",
      "The word 'bank' appears only in a subdomain, lending fake authority",
      "'secure-login' and '/session/new' build a credential-capture page shape",
    ],
    explanation:
      "This combines the subdomain trick with authority words: 'bank-negative4' looks like a bank name, " +
      "but the registered domain — the part that identifies who owns the address — is " +
      "'example-session.example'. Reading right-to-left: the domain is example-session, not any bank. " +
      "Even with HTTPS, the certificate would name the deceptive domain, not a bank.",
    keyLesson:
      "Read the hostname from right to left and stop at the first unusual label. A domain ending in " +
      "something unrelated to the brand is a different site, however official the prefix looks.",
  },
  {
    id: "link08",
    difficulty: "easy",
    url: "https://www.streamflix.example/watch/history",
    isSuspicious: false,
    category: "Legitimate — known brand",
    redFlags: [],
    explanation:
      "A well-formed URL for a service the user recognizes: HTTPS, the correct www subdomain, a domain " +
      "that matches the brand exactly, and a sensible path with no parameters. This is what legitimate " +
      "links look like. It is still wise to reach services through bookmarks you created yourself — but " +
      "nothing here is suspicious.",
    keyLesson:
      "HTTPS plus an exact brand domain plus a coherent path is the normal pattern of a real link. " +
      "Verification is still a habit: when money or credentials are involved, prefer your own bookmark.",
  },
  {
    id: "link09",
    difficulty: "medium",
    url: "https://docs.cloudsync-pro.example/getting-started/install",
    isSuspicious: false,
    category: "Legitimate — unfamiliar but reasonable",
    redFlags: [],
    explanation:
      "You may never have visited this documentation subdomain — that alone is not suspicious. The domain " +
      "matches the product name consistently, the structure (docs subdomain, meaningful path) matches how " +
      "real software companies organize documentation, and there are no tracking parameters or hidden " +
      "redirects. Unfamiliar is not the same as unsafe; the test is whether the domain is coherent with " +
      "who claims to own it.",
    keyLesson:
      "Judge unfamiliar domains by coherence, not by recognition alone. A docs subdomain on the product's " +
      "own domain is reasonable — verify through the product's main site if the stakes are high.",
  },
  {
    id: "link10",
    difficulty: "hard",
    url: "https://shop.megastore.example/deals/weekend?utm_source=newsletter&utm_campaign=dec",
    isSuspicious: false,
    category: "Legitimate — with tracking parameters",
    redFlags: [],
    explanation:
      "This URL contains tracking parameters (utm_source, utm_campaign) — yet it is legitimate. UTM " +
      "parameters are the marketing industry's standard analytics labels; they record where a visit came " +
      "from but do not redirect you or capture credentials. The domain is the store's own, HTTPS is used, " +
      "and the path is meaningful. Tracking parameters deserve attention, not automatic suspicion: check " +
      "the domain first, then decide.",
    keyLesson:
      "The domain decides; parameters describe. utm_* parameters on a real brand domain are normal " +
      "analytics — the danger sign is unfamiliar domains wrapped in redirect chains, not parameters " +
      "themselves.",
  },
];
