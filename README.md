# DabaExpress — WhatsApp order request builder

DabaExpress is a mobile-friendly tool that helps a customer prepare an order message and open WhatsApp to send it to a shop or service provider.

## Features

- Customer enters the shop's international WhatsApp number.
- Adds items, quantities, delivery area, and optional notes.
- Generates a formatted message and opens the official WhatsApp click-to-chat URL.
- No account, database, API key, or payment integration.
- The page does not store submitted information.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Important limits

DabaExpress is a message builder, not a delivery company or marketplace. It does not accept payments, confirm inventory, calculate delivery fees, assign couriers, or guarantee delivery. The customer must verify the business number, price, and terms directly with the merchant.

## Merchant offer and lead capture

A merchant-facing page is available at `/business.html`. It presents a pilot setup offer at 199 DH and includes a Netlify Forms enquiry form (`demande-demo-dabaexpress`). Form submissions are expected to appear in the Netlify project dashboard after a successful deploy with form detection enabled; this must be verified in Netlify. Email notifications are not configured by this repository.

The 199 DH offer is limited to a branded single-page setup, up to 10 merchant-provided products/services, WhatsApp enquiry flow, publication on an available free Netlify subdomain, and one minor correction round. Custom domains, paid services, online payments, inventory, delivery, ads, and ongoing maintenance are excluded.

## Monetization status

The sales page and enquiry capture are prepared. No merchant has yet been acquired, no payment link is configured, and no sales or payment have been recorded.
