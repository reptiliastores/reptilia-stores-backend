Reptilia Payment Backend
========================

This backend implements Stripe PaymentIntent creation and PayPal Orders creation & capture.

Files:
- server.js  - Express server with endpoints for Stripe and PayPal
- package.json - dependencies & scripts
- .env.example - environment variables to copy into .env
- products.json(optional) - you can add a JSON list of products to be returned by /api/products

Quick start (local):
1. Copy .env.example to .env and fill in your keys (Stripe test keys and PayPal sandbox keys).
2. Install dependencies:
   npm install
3. Start server:
   npm start
4. Use frontend (index.html + app.js) pointing to SERVER_URL=http://localhost:4242

Security notes:
- Keep your secret keys out of source control.
- Use webhooks to verify Stripe events.
- This demo stores orders in orders.json (not production-grade).
