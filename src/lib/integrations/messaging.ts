/**
 * Messaging seam — Twilio / WhatsApp ready.
 *
 * Use case: instant guard <-> resident notifications ("Your guest has arrived").
 *
 * To enable:
 *   1. npm i twilio
 *   2. const client = twilio(SID, TOKEN)
 *   3. client.messages.create({ from: TWILIO_WHATSAPP_FROM, to, body })
 */
export const isMessagingConfigured = Boolean(
  process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN,
);

export async function notifyArrival(to: string, visitorName: string) {
  if (!isMessagingConfigured) {
    console.info(`[messaging] mock — ${visitorName} arrived, notify ${to}`);
    return { mocked: true };
  }
  return { mocked: false };
}
