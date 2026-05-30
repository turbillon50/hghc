/**
 * Payments seam — Mercado Pago (primary) / Stripe (optional).
 *
 * Use case: HOA / administration fees and amenity reservations.
 *
 * Mercado Pago:
 *   1. npm i mercadopago
 *   2. new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN! })
 *   3. Create a Preference and redirect to init_point.
 */
export const isMercadoPagoConfigured = Boolean(
  process.env.MERCADOPAGO_ACCESS_TOKEN,
);
export const isStripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);

export interface FeePayment {
  concept: string;
  amount: number;
  currency: string;
}

export async function createCheckout(payment: FeePayment) {
  if (!isMercadoPagoConfigured && !isStripeConfigured) {
    console.info("[payments] mock — would open checkout", payment);
    return { url: "#", mocked: true };
  }
  return { url: "#", mocked: false };
}
