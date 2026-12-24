// Counts the bytes of keys, signatures and the server's key share in the first flight of a TLS 1.3 server.
// It is a lower bound: names, dates, framing and other fields are left out.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

/** Public key and signature in bytes. ECDSA: point form (RFC 5480) and raw r, s (RFC 7518). ML-DSA: FIPS 204 Table 2. */
export const SIGNATURES = {
  ecdsa: { name: 'ECDSA P-256', key: 65, sig: 64 },
  mldsa44: { name: 'ML-DSA-44', key: 1312, sig: 2420 },
  mldsa65: { name: 'ML-DSA-65', key: 1952, sig: 3309 },
  mldsa87: { name: 'ML-DSA-87', key: 2592, sig: 4627 },
};
// Server share (RFC 10024 and RFC 9846), and the 1200-byte datagrams the client's first message needs here.
const SHARES = { x25519: { bytes: 32, datagrams: 1 }, hybrid: { bytes: 1120, datagrams: 2 } };
const LOGS = ['none', 'ecdsa', 'same'] as const;
export const TCP_START = 14600;

export type Choice = { sig: keyof typeof SIGNATURES; between: '0' | '1' | '2'; logs: (typeof LOGS)[number]; share: keyof typeof SHARES };

export function flight({ sig, between, logs, share }: Choice) {
  const { key, sig: size } = SIGNATURES[sig];
  const certificates = (1 + Number(between)) * (key + size);
  const logBytes = logs === 'none' ? 0 : 2 * (logs === 'ecdsa' ? SIGNATURES.ecdsa.sig : size);
  const total = certificates + size + logBytes + SHARES[share].bytes;
  return { certificates, handshake: size, logs: logBytes, share: SHARES[share].bytes, total, datagrams: SHARES[share].datagrams, quic: 3 * 1200 * SHARES[share].datagrams };
}

const count = (n: number) => n.toLocaleString('en-US');
const over = (total: number, limit: number) => total > limit ? 'Yes' : 'Not shown: the real messages are longer than this count';

function parse(values: MathValues): Choice {
  if (!(Object.hasOwn(SIGNATURES, values.sig) && ['0', '1', '2'].includes(values.between) && (LOGS as readonly string[]).includes(values.logs) && Object.hasOwn(SHARES, values.share)))
    throw new InputError('Choose one of the listed settings.');
  return values as unknown as Choice;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'sig', label: 'Signature method for the certificates and the handshake', initial: 'ecdsa', options: Object.entries(SIGNATURES).map(([value, s]) => ({ value, label: s.name })) },
    { key: 'between', label: 'Certificates between the server and the root', initial: '1', options: ['0', '1', '2'].map((v) => ({ value: v, label: v })) },
    { key: 'logs', label: 'Signatures from public logs', initial: 'ecdsa', options: [
      { value: 'none', label: 'None' },
      { value: 'ecdsa', label: 'Two ECDSA P-256' },
      { value: 'same', label: 'Two of the chosen method (a what-if)' }] },
    { key: 'share', label: 'Key exchange', initial: 'hybrid', options: [
      { value: 'x25519', label: 'X25519' },
      { value: 'hybrid', label: 'X25519MLKEM768' }] },
  ],
  run: (values) => {
    const r = flight(parse(values));
    return [
      { label: 'Keys and signatures in the certificates (bytes)', value: count(r.certificates) },
      { label: 'Handshake signature (bytes)', value: count(r.handshake) },
      { label: 'Log signatures (bytes)', value: count(r.logs) },
      { label: 'Server’s key share (bytes)', value: count(r.share) },
      { label: 'At least this many bytes', value: count(r.total) },
      { label: 'QUIC limit before a reply: 3 × ' + count(1200 * r.datagrams) + ' bytes from the client', value: count(r.quic) },
      { label: 'Over the QUIC limit?', value: over(r.total, r.quic) },
      { label: 'Common TCP starting window, at most (bytes)', value: count(TCP_START) },
      { label: 'Over the TCP window?', value: over(r.total, TCP_START) },
    ];
  },
};

const big: Choice = { sig: 'mldsa44', between: '1', logs: 'same', share: 'hybrid' };
export const guess = makeGuess({
  question: 'A server uses ML-DSA-44 for two certificates, the handshake and two log signatures, with the hybrid key exchange X25519MLKEM768. Do its keys and signatures fit in a 14,600-byte TCP starting window?',
  choices: ['Yes, with room to spare', 'Yes, barely', 'No'],
  answer: flight(big).total > TCP_START ? 2 : flight(big).total > 0.9 * TCP_START ? 1 : 0,
  why: 'Keys, signatures and the key share alone are ' + count(flight(big).total) + ' bytes. The rest of the certificates comes on top.',
});
