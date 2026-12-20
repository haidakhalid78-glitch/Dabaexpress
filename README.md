# DabaExpress — WhatsApp order request builder

DabaExpress is a mobile-friendly tool that helps a customer prepare an order message and open WhatsApp to send it to a shop or service provider.

## Features

- Customer enters the shop's international WhatsApp number.
- Adds items, quantities, delivery area, and optional notes.
- Generates a formatted message and opens the official WhatsApp click-to-chat URL.
- No account or database is required for customer order-message preparation. A separate PayPal payment link is used for the merchant installation offer; it does not process customer product orders.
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

A merchant-facing page is available at `/business.html`. It presents a pilot setup offer at 18 EUR and includes a Netlify Forms enquiry form (`demande-demo-dabaexpress`). Form submissions are expected to appear in the Netlify project dashboard after a successful deploy with form detection enabled; this must be verified in Netlify. Email notifications are not configured by this repository.

The 18 EUR offer is limited to a branded single-page setup, up to 10 merchant-provided products/services, WhatsApp enquiry flow, publication on an available free Netlify subdomain, and one minor correction round. Custom domains, paid services, online payments, inventory, delivery, ads, and ongoing maintenance are excluded.

## Monetization status

The sales page, Netlify Forms enquiry form, and PayPal checkout link are present in the repository. The installation offer is 18 EUR with a fixed PayPal checkout amount of 18 EUR. Production deployment, form submissions, and payment receipts must be verified in their respective dashboards. Repository contents alone do not prove a live deployment, acquired merchant, sale, or received payment.


## DabaExpress Studio

A free, browser-only mini-store generator is available at `/studio.html`.

- Generates a standalone mobile storefront as a downloadable HTML file.
- Supports French, English, and Arabic (RTL).
- Adds merchant name, city, description, product names/prices, theme color, and WhatsApp click-to-chat.
- No account, backend, API key, or database is required.
- Merchant data stays in the browser; no server submission is implemented.
- The generated page is a static catalogue/contact page, not a payment processor, inventory system, or delivery service.

The generator is a free lead-in tool. The optional 18 EUR installation service remains a separate human-delivered setup offer. Do not describe the generator itself as a source of guaranteed income.
