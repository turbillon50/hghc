/**
 * Transactional email seam — Resend ready.
 *
 * To enable:
 *   1. npm i resend
 *   2. const resend = new Resend(process.env.RESEND_API_KEY)
 *   3. resend.emails.send({ from, to, subject, html })
 *
 * Primary use: deliver visitor access passes to guests by email.
 */
export const isEmailConfigured = Boolean(process.env.RESEND_API_KEY);

export interface AccessPassEmail {
  to: string;
  visitorName: string;
  passUrl: string;
  validUntil: string;
}

export async function sendAccessPassEmail(payload: AccessPassEmail) {
  if (!isEmailConfigured) {
    console.info("[email] mock — would send access pass", payload);
    return { mocked: true };
  }
  // Wire Resend here.
  return { mocked: false };
}
