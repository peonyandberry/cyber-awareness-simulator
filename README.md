# Cyber Awareness Simulator

An interactive educational web application that trains users to recognize phishing emails, SMS/WhatsApp scams, suspicious links and social engineering tactics through realistic **but entirely fictional** scenarios — ending with a scored quiz and a learning dashboard.

## Educational Objectives

- Recognize the recurring patterns behind phishing and scams: impersonation, urgency, requests for money, codes or credentials.
- Understand how misleading domains, subdomains and URL structures trick users — and how HTTPS differs from trustworthiness.
- Practice the safest response to manipulation: verify through an independently obtained official channel, refuse, and report.

## The Five Training Modules

| Module | Content |
|---|---|
| **Phishing Email Simulator** | 9 fictional emails (6 phishing, 3 legitimate) — verdict training with explanations, red flags and key lessons |
| **SMS & WhatsApp Scam Simulator** | 9 fictional conversations (7 scams, 2 legitimate) in a chat-style viewer, with per-category results |
| **Suspicious Link Detection** | 10 fictional URLs (7 suspicious, 3 legitimate) with a color-coded anatomy breakdown (protocol, subdomain, registered domain, path, query) |
| **Social Engineering Scenarios** | 8 fictional scenarios covering impersonation, urgency/fear, pretexting, baiting, tailgating, quid pro quo, trust exploitation and OTP extraction — safest-response training |
| **Cybersecurity Quiz** | 16 questions across the four learning categories with explanations, category breakdown, best-score tracking and a simulator-scoped performance category |

A **Learning Dashboard** aggregates first-attempt statistics across all modules, shows per-module accuracy, best quiz score, and a learning level (Beginner / Developing / Proficient) derived live from raw progress data.

## Main Features

- Hash-based single-page navigation — all seven routes (`#/`, `#/phishing`, `#/sms`, `#/links`, `#/social`, `#/quiz`, `#/dashboard`)
- First-attempt learning metric: reviews and retries never inflate recorded statistics
- Progress persisted in `localStorage` under a single versioned key (`cas-progress-v1`) with backward-compatible migration
- "SIMULATED — FICTIONAL EXAMPLE" banner on every training item
- Feedback that never relies on color alone (✓/✗ icons + text headers)
- Keyboard-accessible controls with visible focus states; responsive from 360px to desktop

## Technology Stack

- HTML5, CSS3, vanilla JavaScript ES6 (ES modules) — no framework, no build step
- Hash-based routing — GitHub Pages compatible
- `localStorage` for local learning progress (browser-only, nothing uploaded)
- No permanent dependencies; `npx serve` is used ad hoc for local development

## Project Structure

```
├── index.html            App shell: header, sidebar, mobile drawer, main view
├── css/style.css         Design system and all component styles
├── js/
│   ├── main.js           Entry point: routes, header progress wiring
│   ├── router.js         Hash router with 404 fallback
│   ├── store.js          Progress store: record/complete/level + localStorage
│   ├── ui.js             Shared UI builders (cards, badges, notices, buttons)
│   ├── navigation.js     Sidebar + mobile drawer (Escape close, focus management)
│   ├── data/             Fictional scenario datasets (phishing, sms, links, social, quiz)
│   └── modules/          One module per route (home, 5 modules, dashboard, placeholder builder)
└── assets/               Reserved for icons
```

## Running Locally

The application uses JavaScript ES modules, so it must be served over HTTP.
Opening `index.html` directly with `file://` is **not supported** (browsers block module loading from `file://` URLs).

```bash
npx serve .
```

Then open the printed address (for example `http://localhost:3000`) in your browser.

Alternative: the VS Code "Live Server" extension also works.

## Browser Testing

1. Serve the app locally as above.
2. Walk all seven routes; verify each page renders and navigation highlights the active item.
3. Complete each simulator: every verdict/answer must produce feedback, and the dashboard should update.
4. Refresh mid-way — progress must persist.
5. Review a completed module — recorded first-attempt statistics must not change.
6. Test the mobile drawer at a narrow viewport (open, Escape-close, navigation).
7. Check the browser console for errors (there should be none).

## Safety Statement

This is an educational simulator only.

- All emails, messages, URLs, phone numbers and scenarios are fictional and created for training purposes.
- The app never sends messages or emails, never collects passwords, OTPs or personal information, and never visits or fetches the URLs shown.
- No malware, tracking pixels or exploit functionality is included.
- All learning statistics stay in your browser's local storage.

## Development Status

- Application shell, navigation, routing: complete.
- **All five educational modules implemented** (see table above).
- Dashboard with integrated statistics and learning-level logic: complete.
- Remaining work: publication preparation (license decision, Git initialization and push, deployment).

## License

This project is licensed under the [MIT License](LICENSE) — see the `LICENSE` file for the full license text.
