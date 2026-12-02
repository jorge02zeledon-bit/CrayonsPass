# CrayonsPass

Christmas-themed event ticketing for **Crayons Christian School**. First event: the Christmas Play on December 4, 2026.

- Next.js 16 (App Router) + Tailwind CSS 4, deployed on Vercel
- Stripe Checkout for the $10 guest tickets (Crayons students are free)
- Orders, attendees and check-in state live in Stripe Checkout Session metadata, so there is no database to run
- QR tickets at `/t/<id>`, Apple Wallet `.pkpass` and Google Wallet passes (when certificates are configured), calendar file, printable ticket
- Staff check-in at `/admin` (orders list, per-attendee check-in, CSV export) and `/admin/scan` (camera QR scanner)

## Configuration

Copy `.env.example` and fill in the values in Vercel (Project → Settings → Environment Variables):

| Variable | Required | Purpose |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | yes | Stripe secret key (`sk_live_…`). |
| `STRIPE_ACCOUNT_ID` | if using an Organization key | The `acct_…` to act on (sent as `Stripe-Context`). |
| `ADMIN_PASSCODE` | yes | Passcode staff enter at `/admin`. |
| `NEXT_PUBLIC_SITE_URL` | yes | Public URL, e.g. `https://crayonspass.com`. Used in QR codes and Stripe redirects. |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_SCHOOL_ADDRESS`, `NEXT_PUBLIC_VENUE_ADDRESS` | no | Shown on the site and tickets. |
| `RESEND_API_KEY`, `EMAIL_FROM` | no | Email the ticket link after purchase. Stripe receipts can be enabled separately in the Stripe dashboard. |
| `APPLE_PASS_TYPE_ID`, `APPLE_TEAM_ID`, `APPLE_PASS_CERT_PEM`, `APPLE_PASS_KEY_PEM`, `APPLE_PASS_KEY_PASSPHRASE`, `APPLE_WWDR_PEM` | no | Enables "Add to Apple Wallet". Needs an Apple Developer Program account and a Pass Type ID certificate. |
| `GOOGLE_WALLET_ISSUER_ID`, `GOOGLE_WALLET_SERVICE_ACCOUNT_JSON` | no | Enables "Add to Google Wallet". |

Without the Apple/Google variables the ticket page offers "Save ticket image", calendar and print instead.

## Adding a future event

Add an entry to `src/config/events.ts`. Pages, the purchase form, tickets and the admin views pick it up automatically. Set `featured: true` on the event the homepage should highlight.

## Development

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```
