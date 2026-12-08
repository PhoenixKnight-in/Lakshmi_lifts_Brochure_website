/*
  Delivers form submissions through Web3Forms (https://web3forms.com) to the client's inbox.
  The access key is public by design (it only allows sending to the configured address) and is
  read from VITE_WEB3FORMS_KEY. Without a key the site never pretends to send: forms offer a
  WhatsApp or email hand-off instead.
*/

const ENDPOINT = 'https://api.web3forms.com/submit';

export const formKey = import.meta.env?.VITE_WEB3FORMS_KEY || '';
export const canSend = () => Boolean(formKey);

/**
 * @param {{subject: string, fields: Record<string, string>, botcheck?: boolean}} input
 * @returns {Promise<{ok: boolean, message: string}>}
 */
export async function sendForm({ subject, fields, botcheck = false }) {
  if (!formKey) return { ok: false, message: 'Online sending is not set up yet.' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: formKey,
        subject,
        from_name: 'Lakshmi Lifts website',
        botcheck,
        ...fields,
      }),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success !== false) return { ok: true, message: data.message ?? 'Sent' };
    return { ok: false, message: data.message ?? `The form service answered ${res.status}.` };
  } catch (e) {
    return {
      ok: false,
      message:
        e.name === 'AbortError'
          ? 'The form service did not answer in time.'
          : 'No connection to the form service.',
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Plain-text summary of the fields, used for the WhatsApp and email hand-off. */
export const summarise = (subject, fields) =>
  [
    subject,
    '',
    ...Object.entries(fields)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`),
  ].join('\n');
