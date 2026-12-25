/** Rounded plain decimal without trailing zeros: toString would write small values as 1e-7. */
export const plainDecimal = (x: number, places: number): string => x.toFixed(places).replace(/\.?0+$/, '').replace(/^-0$/, '0');
