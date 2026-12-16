# DabaExpress Autonomous — version 0.1

## Objective
A zero-cost operations console for the DabaExpress merchant mini-site offer. It coordinates six deterministic agents in one browser-based tool:
1. Prospect intake
2. Lead qualification (transparent rule-based score)
3. Sales-message drafting (French and Darija)
4. Payment follow-up (manual PayPal verification)
5. Merchant onboarding / production checklist
6. QA and delivery checklist

## Current implementation
- `/autonomous.html` is a local-first browser console.
- Records are stored in the current browser's localStorage only.
- JSON backup export/import is available.
- No third-party AI model, API key, paid integration, external database, or scheduled worker is used.
- The console does not send messages, verify payments, deploy merchant pages, or publish content.
- It must not be used to store passwords, payment details, private customer information, or API secrets.

## Approval gates
- Contact: user manually reviews and sends any message, and only contacts businesses through appropriate public professional channels or with consent.
- Payment: user verifies the transaction in the official PayPal account before marking it confirmed.
- Production: merchant approval of business details, phone number, product list, text, and image rights is required.
- Delivery: QA checks and merchant sign-off are required before publication.

## Important limitations
This is an operational assistant, not six independent AI agents. The scoring and message templates are deterministic. Data does not sync across browsers/devices and can be lost when browser storage is cleared. Export backups regularly. Render free web services may spin down and are not recommended for critical production workloads.

## Run locally
Node.js 20 or newer:
```bash
npm install
npm start
``
Open `http://localhost:3000/autonomous.html`.

## Render deployment proposal
The accompanying `render.yaml` proposes one free Node web service in Frankfurt. The Blueprint plan must be reviewed before approval. No paid resources or secrets are included.
