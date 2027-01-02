// Everything about the newsletter that may change: its words, and where the form sends an address.

// The public form address of Kit, no secret. The security rules in astro.config.mjs and public/_headers must allow its host.
export const kitForm = 'https://app.kit.com/forms/10432840/subscriptions';

export const words = {
  title: 'The Quantum Newsletter',
  promise: 'The science. The money. The truth.',
  terms: 'Free, every week.',
  field: 'Your email',
  button: 'Sign me up',
  done: 'Check your inbox to confirm.',
  wrong: 'Check your email address.',
  failed: 'That did not work. Try again.',
};

/**
 * What Kit's answer means. It can take an address (`success`), or first ask for a check that a person is there (`quarantined`).
 * That check is a page of Kit, and only an address of Kit is followed.
 */
export const outcome = (answer: { status?: string; url?: string }): { done: true } | { check: string } | { failed: true } => {
  if (answer.status === 'success') return { done: true };
  const check = answer.status === 'quarantined' && answer.url ? URL.parse(answer.url) : null;
  return check?.protocol === 'https:' && /(^|\.)(kit|convertkit)\.com$/.test(check.hostname) ? { check: check.href } : { failed: true };
};
