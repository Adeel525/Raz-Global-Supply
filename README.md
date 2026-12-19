# Raz Global Supply

Corporate website and commerce foundation for Raz Global Supply, a North America-based wholesale distribution and trading company. The public site presents the business. The catalogue, cart, checkout, and admin area become operational as configuration is added. Nothing on the site invents products, prices, addresses, or a successful payment.

The original static prototype is preserved in `legacy/`.

## Technology stack

- Next.js 16.5 App Router, React, TypeScript
- Tailwind CSS 4 and shadcn/ui on the Radix Nova preset (`radix-nova`), the current Radix style that replaced the older `new-york` name in the shadcn CLI
- Prisma 6 and PostgreSQL
- Auth.js (next-auth v5 beta) credentials sessions for admin
- Zod, React Hook Form, Sonner
- Stripe behind a server-only payment adapter
- Resend-compatible email HTTP API behind an email adapter

## Installation

```bash
npm install
```

`postinstall` generates the Prisma client. Node.js 20 or newer is required. This project was built with Node.js 24.

## Development commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npm test
npm run test:e2e
```

## Environment configuration

Copy `.env.example` to `.env`.

| Variable | Local development | Production |
| --- | --- | --- |
| `DATABASE_URL` | Required for catalogue, cart, forms, and admin data | Required |
| `AUTH_SECRET` | Required for admin login and the signed cart cookie | Required |
| `ADMIN_EMAIL` | Required to sign in | Required |
| `ADMIN_PASSWORD_HASH` | Required to sign in | Required |
| `NEXT_PUBLIC_SITE_URL` | Use `http://localhost:3000` | Required for canonical URLs and payment return links |
| `STORE_CURRENCY` | Optional until paid checkout | Required before paid checkout |
| `CONTACT_TO_EMAIL` | Optional | Required before email notification |
| `EMAIL_FROM_ADDRESS` | Optional | Required before email notification |
| `EMAIL_PROVIDER_API_KEY` | Optional Resend API key | Required before email notification |
| `STRIPE_SECRET_KEY` | Optional test key | Required before paid checkout |
| `STRIPE_WEBHOOK_SECRET` | Optional | Required so webhooks can confirm payment |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Optional test key | Required before paid checkout |

Generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Generate an admin password hash:

```bash
node -e "console.log(require('bcryptjs').hashSync('choose-a-password', 12))"
```

Next.js expands `$` inside `.env` files. Escape each `$` in `ADMIN_PASSWORD_HASH` as `\$`, or the loaded hash will be truncated and sign-in will fail.

The local `.env` used while building this repository signs in as `admin@localhost` with password `LocalAdmin123!`. Change both before the site is shared or deployed.

Missing configuration is reported in the interface. The site does not pretend that email, shipping, tax, or payment is working when it is not.

## Database setup

PostgreSQL 16 is defined in `docker-compose.yml`.

```bash
docker compose up -d
npx prisma migrate deploy
npm run db:seed
```

`npm run db:migrate` creates a new migration during development. The initial migration is `prisma/migrations/20261216100000_init`.

The seed writes empty site settings only. It does not create demonstration products.

Docker Desktop was not running in the environment where this project was built, so the migration SQL was generated with `prisma migrate diff` and has not been applied to a live database here.

## Admin authentication

Admin routes live under `/admin` and redirect to `/admin/login`. The proxy and each admin layout both require a session whose email matches `ADMIN_EMAIL`. There is no public dashboard and no password in source code.

Set `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD_HASH` before expecting a login to succeed.

## Email

Enquiry forms validate with Zod, reject a filled honeypot, require the form to have been open for at least three seconds, and rate-limit by a hashed client address. Valid submissions are stored first. Email is sent only when `CONTACT_TO_EMAIL`, `EMAIL_FROM_ADDRESS`, and `EMAIL_PROVIDER_API_KEY` are set. The provider call uses the Resend API. The interface says when a message was stored but not emailed.

## Contact forms

- `/contact`
- `/request-a-quote`
- `/supplier-partnership`

All three need `DATABASE_URL`. Without it, the visitor is told that storage is not available.

## Payment provider

Stripe Checkout is created only when the database, store currency, a flat shipping amount, a tax rate in basis points, both Stripe keys, and `NEXT_PUBLIC_SITE_URL` are set. Prices and totals are calculated on the server from the catalogue. An order is inserted as `PENDING`. It becomes `PAID` only after Stripe reports `payment_status=paid` on a retrieved session or a signature-checked webhook. Choosing Paid in the admin does not mark an unpaid order as paid.

Configure the webhook endpoint as `/api/webhooks/stripe`.

Shipping and tax are flat settings in the admin, not assumed rates. Leave them blank until the business confirms them. Paid checkout stays closed until then.

## E-commerce activation

1. Apply migrations and sign in to `/admin`.
2. Create categories, then products. Leave products as drafts until the copy, images, and price are real.
3. Set store currency, shipping minor units, and tax basis points in Website configuration.
4. Add Stripe test keys and the public site URL.
5. Confirm the draft legal pages before taking a real payment.

Quote-only products cannot be added to the cart. They link to the quote form.

## Production build

```bash
npm run build
npm run start
```

## Deployment

Host the Next.js server on a Node.js platform with PostgreSQL. Set the environment variables above in the host, not in the repository. Run `npx prisma migrate deploy` before serving traffic. Point the Stripe webhook at the public `/api/webhooks/stripe` URL. Serve the site over HTTPS. `NEXT_PUBLIC_SITE_URL` must be the canonical origin.

Uploaded product images are written to `public/uploads`. Use durable object storage before running more than one server instance.

## Troubleshooting

- Admin login always fails: the email must match `ADMIN_EMAIL`, and the hash must be a bcrypt hash of the password, not the password itself.
- Cart does not persist: set `AUTH_SECRET`.
- Forms say the database is not available: start Postgres and set `DATABASE_URL`.
- Checkout will not continue: read the blocker on the page. Currency, shipping, tax, Stripe, and the site URL are separate requirements.
- An order stays unpaid after returning from Stripe: the webhook secret or the session retrieve call did not confirm payment. That is intentional.

## Outstanding company information

Do not launch paid commerce or treat the legal pages as approved until the owner supplies:

- The exact legal company name, if it differs from Raz Global Supply
- Registered country and jurisdiction
- Registered business address
- Business contact email
- Telephone, if one should be published
- Approval of the monogram and wordmark
- Real product categories, product information, images, and prices
- Operating currency
- Payment account
- Shipping arrangements
- Applicable taxes
- Returns and refund policy
- Social media URLs
- Website domain

No address, phone, social account, product, price, or partnership has been invented to fill those gaps.
