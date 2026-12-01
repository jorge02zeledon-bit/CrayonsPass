import Stripe from "stripe";

let cached: Stripe | null = null;

function proxyAgent(): Stripe.StripeConfig["httpAgent"] {
  const proxy = process.env.STRIPE_HTTPS_PROXY;
  if (!proxy) return undefined;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { HttpsProxyAgent } = require("https-proxy-agent") as typeof import("https-proxy-agent");
  return new HttpsProxyAgent(proxy);
}

export function stripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

/**
 * Stripe client. Supports both account keys and Organization keys.
 * Organization keys require STRIPE_ACCOUNT_ID (acct_...) which is sent as the Stripe-Context header.
 */
export function getStripe(): Stripe {
  if (cached) return cached;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  cached = new Stripe(key, {
    stripeContext: process.env.STRIPE_ACCOUNT_ID || undefined,
    // Local testing behind an HTTPS proxy only; unset in production.
    httpAgent: proxyAgent(),
    appInfo: { name: "CrayonsPass", url: "https://crayonspass.com" },
    maxNetworkRetries: 2,
  });
  return cached;
}
