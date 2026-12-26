// Reference values for the Grover and amplitude amplification labs, in whole numbers. Tests only; nothing here comes from the labs.
/** The nearest number with five digits to ±√(num/den), and whether it is that number. Whole numbers only, so nothing is rounded before the comparison. */
export function fiveDigits(num: bigint, den: bigint, root: boolean, negative = false): string {
  const S = 100000n;
  let n = 0n, step = 1n << 17n;
  // Largest n with n/S <= value, then round half up.
  const below = (n: bigint, d: bigint) => root ? n * n * den <= num * d * d * S * S : n * den <= num * d * S;
  for (; step; step >>= 1n) if (below(n + step, 1n)) n += step;
  const exact = root ? n * n * den === num * S * S : n * den === num * S;
  if (!exact && below(2n * n + 1n, 2n)) n++;
  const text = String(Number(n) / 1e5);
  return (exact ? '' : '≈ ') + (negative && n ? '−' : '') + text;
}

/** Amplitudes of one marked and one other item, times √N·N^j, from the round "flip, then 2·mean − a" written for whole numbers. */
export function rounds(N: number, M: number, J: number) {
  let u = 1n, w = 1n, d = 1n;
  const n = BigInt(N), m = BigInt(M), out: { u: bigint; w: bigint; d: bigint }[] = [{ u, w, d }];
  for (let j = 0; j < J; j++) { const s = (n - m) * w - m * u; [u, w] = [2n * s + n * u, 2n * s - n * w]; d *= n; out.push({ u, w, d }); }
  return out;
}
