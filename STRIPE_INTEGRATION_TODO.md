# Stripe Integration: remaining steps

CrayonsPass uses **Hosted Stripe Checkout**. The Checkout Session is created in one place:
[src/app/api/checkout/route.ts](src/app/api/checkout/route.ts). The Checkout Studio parameters have been
applied to that call. This file is the single source of truth for what is left to do.

## Values to Replace

No placeholder values remain. The `sample_only` parameters already use real values:

| Field | Current Value | Notes |
|-------|--------------|-------|
| mode | `payment` | One-time ticket purchase. Correct as is. |
| success_url | `${NEXT_PUBLIC_SITE_URL}/t/{CHECKOUT_SESSION_ID}?welcome=1` | The ticket page. Keep the `{CHECKOUT_SESSION_ID}` template. |
| cancel_url | `${NEXT_PUBLIC_SITE_URL}/tickets/<event-slug>?canceled=1` | Returns to the ticket form with a notice. |
| line_items | `price_data` built from `src/config/events.ts` (`priceCents`, currency, quantity = number of paying guests) | No Dashboard Price ID is needed. To change the ticket price, edit `priceCents` on the event. |

## Configured Parameters

These parameters were configured in Checkout Studio and are already set in the call.

**Files containing these parameters:**
- [src/app/api/checkout/route.ts](src/app/api/checkout/route.ts)

| Parameter | Value |
|-----------|-------|
| ui_mode | `hosted_page` (installed SDK is `stripe` 23.2.0, which is 21.0.0 or newer) |
| billing_address_collection | `auto` |
| phone_number_collection | `{ enabled: false }` |
| automatic_tax | `{ enabled: false }` |
| allow_promotion_codes | `false` |
| submit_type | `auto` |
| integration_identifier | `hosted_web_0002` |
| origin_context | `web` |
| payment_method_collection | Not set. It only applies to `subscription` mode and this integration uses `payment`. |

Parameters that are part of the ticketing system and were intentionally kept, even though Checkout Studio
does not manage them: `customer_email`, `metadata`, `payment_intent_data`, `custom_text`, `expires_at`.
The order (attendees, contact details, check-in state) is stored in the session `metadata`, so removing it
would break tickets and check-in.

## Setup

### Environment variables (Vercel: project `crayonstickets`, Settings, Environment Variables)

| Variable | Status | Purpose |
|----------|--------|---------|
| `STRIPE_SECRET_KEY` | **You must add this** | Secret key from the Stripe Dashboard (`sk_live_...`). Never commit it. |
| `STRIPE_ACCOUNT_ID` | Set (`acct_1USPTiJNEvQiQ6qR`) | Required because the key is an Organization key. Sent as the `Stripe-Context` header. |
| `NEXT_PUBLIC_SITE_URL` | Set | Used to build `success_url` and `cancel_url`. |
| `ADMIN_PASSCODE` | Set | Staff passcode for `/admin`. |

No publishable key or webhook secret is needed: the hosted page is a redirect, and the ticket page verifies
`payment_status` directly with the Stripe API instead of relying on a webhook. If you later want
`checkout.session.completed` webhooks (for example to send emails from a queue), add `STRIPE_WEBHOOK_SECRET`
and a `/api/webhook` route.

The Stripe client is initialised in [src/lib/stripe.ts](src/lib/stripe.ts) without pinning an API version,
so it uses the SDK's default.

### Stripe account activation (blocking)

The account `acct_1USPTiJNEvQiQ6qR` is currently **Restricted**: `charges_enabled` is false and Checkout
refuses to start until a business name is set. In the Stripe Dashboard, open that account and complete
**Activate payments** (business details, representative, bank account). Once verified, ticket sales work
with no code changes.

### Dependencies

`stripe` is already installed (see `package.json`). Nothing else to add.

## How it works

1. A family fills in the ticket form at `/tickets/christmas-play` (attendees, who is a student, contact details).
2. The form posts to `POST /api/checkout`, which validates the order, counts paying guests, and calls
   `stripe.checkout.sessions.create` with one line item (`$10 × paying guests`) and the order in `metadata`.
3. The browser is redirected to the Stripe-hosted Checkout page (`session.url`).
4. After payment Stripe redirects to `/t/{CHECKOUT_SESSION_ID}?welcome=1`. That page retrieves the session,
   confirms `payment_status === "paid"`, and renders the QR ticket.
5. Staff scan the QR at `/admin/scan`; check-ins are written back to the session `metadata`.

## Testing

Stripe test mode uses a separate sandbox and its own `sk_test_...` key. To test end to end, set
`STRIPE_SECRET_KEY` to the sandbox key (and `STRIPE_ACCOUNT_ID` to the sandbox account id if it is also an
Organization key) in a Preview environment, then pay with:

| Card number | Result |
|-------------|--------|
| `4242 4242 4242 4242` | Succeeds |
| `4000 0000 0000 9995` | Declined (insufficient funds) |
| `4000 0025 0000 3155` | Requires 3D Secure authentication |

Use any future expiry date, any 3-digit CVC, and any ZIP code.

## Next steps

- Complete Stripe account activation (above). This is the only blocker for live sales.
- Add `STRIPE_SECRET_KEY` to Vercel and redeploy.
- Optional: enable customer receipts in the Stripe Dashboard (Settings, Emails) or set `RESEND_API_KEY`
  and `EMAIL_FROM` for the branded ticket email.
- Future events: add an entry in `src/config/events.ts`; the checkout call picks up its price automatically.
- Orders live in Stripe: Dashboard, Payments, or the site's `/admin` page (orders, check-in, CSV export).

## Resources

- https://support.stripe.com
- https://docs.stripe.com/mcp
- https://docs.stripe.com/payments/checkout
