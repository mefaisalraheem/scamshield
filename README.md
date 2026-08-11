# 🛡️ ScamShield

**Is this message trying to scam me?**

ScamShield is a privacy-first, open-source web app that helps you detect scam messages, phishing emails, suspicious URLs, and fraudulent job offers. Paste any text and get an instant risk analysis with highlighted warning signs and actionable recommendations.

## ✨ Features

- **Instant Risk Score** — 0–100 risk assessment with color-coded feedback
- **Pattern Detection** — Identifies 10+ scam warning signs (urgency, personal info requests, fake URLs, payment requests, etc.)
- **Suspicious Highlights** — Visually marks risky phrases in your original text
- **Actionable Recommendations** — Get clear "do" and "don't" guidance
- **URL Analysis** — Dedicated URL scanner with domain reputation checks
- **Privacy First** — 100% client-side processing. No data is stored or sent to any server.
- **Dark/Light Ready** — Clean, accessible design system

## 🚀 Quick Start

### Option 1: Open index.html directly
```bash
# Clone the repository
git clone https://github.com/mefaisalraheem/scamshield.git
cd scamshield

# Open in your browser
open index.html   # macOS
xdg-open index.html   # Linux
start index.html   # Windows


📁 Project Structure
text
scamshield/
├── index.html              # Main HTML entry
├── css/
│   └── style.css          # Complete design system
├── js/
│   ├── app.js             # App initialization & event wiring
│   ├── detector.js        # Core scam detection engine
│   ├── ui.js              # UI rendering & interactions
│   └── utils.js           # Utility functions
└── README.md

🧠 How It Works
Pattern Matching — Scans text against a comprehensive database of scam indicators

Weighted Scoring — Each warning sign contributes to the final risk score

Contextual Analysis — Detects suspicious URLs, domain impersonation, and brand mismatches

Smart Recommendations — Dynamically generated advice based on detected threats

🎯 Detection Categories
Category	Example Matches
⏰ Urgency	"act now", "limited time", "immediate"
🔐 Personal Info	"verify your account", "SSN", "password"
🔗 Suspicious URLs	"bit.ly", "click here", obscure domains
💰 Payment Requests	"wire transfer", "gift card", "crypto"
🏆 Prize Scams	"winner", "lottery", "inheritance"
🎭 Impersonation	"Bank of America", "IRS", "Amazon"
⚠️ Threats	"suspend", "legal action", "arrest"
💼 Fake Jobs	"remote work", "no experience", "high income"
✨ Too Good To Be True	"guaranteed", "risk free", "free"
📝 Suspicious Language	"kindly", "do the needful"
🛡️ Privacy Policy

Zero Data Storage — No messages, URLs, or analysis results are stored

No External Requests — All processing happens in your browser

No Analytics — No tracking, cookies, or third-party scripts

🧪 Examples
Try these built-in examples to see ScamShield in action:

Phishing Email — Fake bank verification

Job Offer — Remote work scam

Prize Scam — Lottery winner fraud

Bank Alert — Urgent account verification

🔧 Development
Prerequisites
Modern web browser (Chrome, Firefox, Safari, Edge)

Basic understanding of HTML/CSS/JavaScript

Customizing Detection Rules
Add or modify patterns in js/detector.js:

javascript
// Example: Add a new pattern
newPattern: {
    keywords: ['your keyword', 'another keyword'],
    weight: 15,  // Impact on risk score
    label: 'Display Name',
    emoji: '🔍'
}
Theming
CSS variables in css/style.css allow easy customization:

css
:root {
    --color-primary: #1a56db;  /* Change brand color */
    --color-danger: #b91c1c;   /* Change high risk color */
    /* ... see style.css for all variables */
}
📊 Browser Support
Browser	Version
Chrome	90+
Firefox	88+
Safari	14+
Edge	90+

🤝 Contributing
Contributions are welcome! Please:

Fork the repository

Create your feature branch (git checkout -b feature/amazing-feature)

Commit your changes (git commit -m 'Add amazing feature')

Push to the branch (git push origin feature/amazing-feature)

Open a Pull Request

📝 License

MIT License — see LICENSE file for details.

⚠️ Disclaimer

ScamShield is a tool to assist in identifying potential scams. It is not a guarantee of safety. Always use your best judgment and verify through official channels when in doubt.

🙏 Acknowledgments

Built with vanilla JavaScript — no frameworks needed

Design inspired by modern security tools

Pattern database compiled from real-world scam examples

🛡️ Stay safe. Stay vigilant.