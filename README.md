🔹 Using ngrok (most popular way)
Step 1: Install ngrok

👉 https://ngrok.com/download

Verify:

ngrok version

Step 2: Start your NestJS app
npm run start:dev


Running on:

http://localhost:3000

Step 3: Expose localhost via ngrok
ngrok http 3000


You’ll get something like:

https://a1b2c3d4.ngrok-free.app

Step 4: Create webhook in Stripe Dashboard

Now you CAN create a webhook in Stripe Dashboard.

Stripe Dashboard → Developers → Webhooks

Add endpoint

Endpoint URL:

https://a1b2c3d4.ngrok-free.app/stripe/webhook


Listen to events on:
✅ Events on connected accounts

Select events

Add endpoint

Copy Signing secret (whsec_...)

Put it in .env:

STRIPE_WEBHOOK_SECRET=whsec_xxxxx

Step 5: Trigger connected account event

From Stripe Dashboard or API:

Create payment / subscription for connected account

Stripe will call:

https://a1b2c3d4.ngrok-free.app/stripe/webhook


Your NestJS app receives it 🎉