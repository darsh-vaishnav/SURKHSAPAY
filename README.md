# SurakshaPay — Safe & Simple UPI Payments Prototype

**SurakshaPay** is a mobile-first UPI payment safety web application designed for first-time UPI users and elderly citizens in India. Built purely with **HTML5**, **CSS3**, and **vanilla JavaScript (ES6)**, it demonstrates real-time scam prevention, recipient verification, trusted family approval, safe QR scanning, bilingual English/Hindi support, and one-tap dispute reporting.

> **Prototype Disclaimer:** SurakshaPay is a frontend hackathon prototype. It does **not** connect to real bank accounts, collect UPI PINs, send real SMS messages, or execute real financial transactions. All balances, payments, QR scans, family approvals, and dispute reports are locally simulated in the browser using `localStorage`.

---

## Project Structure

```text
surakshapay/
├── index.html   # Semantic HTML5 layout for all screens and modals
├── style.css    # Mobile-first (390px) fintech styling and Large Text Mode
├── script.js    # Vanilla ES6 state, scam engine, workflows, and EN/HI translations
└── README.md    # Project documentation and demo guide
```

---

## Key Features

- **Welcome & Language Selection:** Onboarding screen introducing SurakshaPay's protections with instant English (`EN`) and Hindi (`हिन्दी`) selection.
- **Home Dashboard:** Displays simulated balance (`₹42,850.00`), quick actions (**Send Money**, **Scan QR**, **Request Money**), a non-intrusive **Suraksha Safety Shield** status card, **Trusted Family Guard** summary, trusted contacts, and recent transactions.
- **4-Step Send Money Flow:**
  1. Select a saved contact or enter a custom UPI ID.
  2. Verify recipient name, UPI ID, bank name, and saved/unknown status before entering an amount.
  3. Enter the INR (`₹`) amount with validation and choose a payment purpose.
  4. Review full payment details before confirming (without collecting any UPI PIN).
- **Real-Time Scam Detection (`evaluatePaymentRisk`):** Interrupts risky payments with a clear warning modal when:
  - Sending money to an unknown recipient
  - Sending to a flagged suspicious UPI ID (e.g., `kyc.reward@ybl`, `lucky.bonus@ybl`)
  - Entering an unusually large amount (`₹10,000` or more)
  - Responding to a simulated collect request
  - Using suspicious phrases in the description (e.g., `receive cashback`, `verification fee`, `lottery`, `kyc`)
- **Trusted Family Member Approval:** Lets users configure a trusted family member, phone number, and approval threshold (default `₹5,000`). Payments exceeding the threshold or flagged as unusual pause at a **Family Approval Required** screen with a simulated pending state and an in-app approver simulation (**Approve** / **Reject**).
- **QR Code Safety (`Scan QR`):** Simulated QR scanner explaining camera permission and reminding users that *"Scanning a QR code to send money will not earn you money."* Includes quick simulations for a verified merchant QR and an unknown person QR.
- **Transaction History & One-Tap Report / Dispute:** Searchable and filterable (**All**, **Successful**, **Pending**, **Failed**) transaction history with detailed views and an in-app dispute form that generates a mock complaint reference number (`SP-CMP-2026-XXXX`).
- **Accessibility & Bilingual Support:** Full English and simple Hindi translations across every screen, plus an optional **Large Text Mode** (`A+`) toggle.

---

## How to Run

No build tools, package managers, or backend servers are required:

1. Open `/Users/abhi/antigravity/surakshapay/index.html` directly in any modern web browser (Chrome, Safari, Firefox, or Edge).
2. *(Optional)* For mobile preview during a hackathon demo, open Browser DevTools and switch to a **390 × 844** mobile viewport (or simply view the centered `390px` mobile frame on desktop).

---

## Quick Hackathon Demo Scenarios

Inside **Send Money**, **Scan QR**, and **Request Money**, you can test every safety flow immediately:

- **Normal Safe Payment:** Tap **Priya Sharma** or **Annapurna Kirana Store**, enter `₹500`, and confirm — completes cleanly with no scam modal.
- **Scam Warning Modal:** Use the **Unknown UPI**, **Suspicious ID** (`kyc.reward@ybl`), or **Collect Request** quick test chips, or type `receive cashback` / `verification fee` in the payment purpose.
- **Family Approval Gate:** Send `₹6,000` (above the default `₹5,000` limit) to trigger the **Family Approval Required** screen and test approving or rejecting as the trusted family member.
- **QR Safety Check:** Open **Scan QR** and compare **Simulate Scan: Verified Kirana Store** vs. **Simulate Scan: Unknown Person QR**.
- **Dispute Flow & Hindi Mode:** Open **History**, click **Report / Dispute** on any transaction to generate a simulated complaint reference, and tap `हिन्दी` in the top bar to switch languages live.
