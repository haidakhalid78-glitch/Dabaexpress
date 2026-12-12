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

## Monetization path

Offer local shops a paid setup/customization service: branded order page, product list, delivery zones, and a WhatsApp message template. Validate with a few merchants before quoting a price. A payment link, merchant onboarding, and operational delivery network are not currently configured.

No sales or payment have been recorded by this repository.
