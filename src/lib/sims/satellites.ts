// Where a satellite can be seen from, for a round Earth and a circular orbit. Geometry only.
// R and GM: NASA Earth fact sheet (volumetric mean radius and GM).
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, type MathLab } from './math-lab.ts';

export const R = 6371, GM = 398600; // km and km^3/s^2
const rad = Math.PI / 180;

/** Distance in km to a satellite h km up, seen e degrees above the horizon. */
export const distance = (h: number, e: number): number =>
  Math.sqrt((R + h) ** 2 - (R * Math.cos(e * rad)) ** 2) - R * Math.sin(e * rad);

/** Angle at the Earth's centre (radians) from the point under the satellite to the farthest station that sees it at e degrees or more. */
export const reach = (h: number, e: number): number => Math.acos((R * Math.cos(e * rad)) / (R + h)) - e * rad;

/** Farthest apart, along the ground, two stations can be and both see the satellite at e degrees or more. */
export const maxApart = (h: number, e: number): number => 2 * R * reach(h, e);

/** One full orbit in seconds. */
export const period = (h: number): number => 2 * Math.PI * Math.sqrt((R + h) ** 3 / GM);

/** Seconds above e degrees on a pass straight overhead, the Earth not turning. */
export const passTime = (h: number, e: number): number => (reach(h, e) / Math.PI) * period(h);

const whole = (x: number) => String(Math.round(x));

export const mathLab: MathLab = {
  controls: [
    { key: 'height', label: 'Height of the orbit (km)', initial: '500', hint: '200 to 2000' },
    { key: 'elevation', label: 'Lowest height above the horizon that the stations accept (degrees)', initial: '10', hint: '0 to 80' },
    { key: 'apart', label: 'Distance between the two stations along the ground (km)', initial: '7600', hint: '0 to 20000' },
  ],
  run: (v) => {
    const h = parseBoundedDecimal(v.height, 'Height of the orbit', 200, 2000, 12);
    const e = parseBoundedDecimal(v.elevation, 'Lowest height above the horizon', 0, 80, 12);
    const apart = parseBoundedDecimal(v.apart, 'Distance between the stations', 0, 20000, 12);
    return [
      { label: 'Distance to the satellite when it is that low', value: whole(distance(h, e)) + ' km' },
      { label: 'Time above that height, for a pass straight overhead', value: whole(passTime(h, e)) + ' s' },
      { label: 'Farthest apart two stations can be and both see it at once', value: whole(maxApart(h, e)) + ' km' },
      { label: 'Your two stations', value: apart <= maxApart(h, e) ? 'Can see it at the same moment' : 'Cannot see it at the same moment' },
    ];
  },
};

const choices = ['Yes', 'Only if both accept a satellite right at the horizon', 'No, at any height above the horizon'];
export const guess = makeGuess({
  question: 'Two stations are 7,600 km apart along the ground. A satellite flies 500 km up. Can both see it at the same moment?',
  choices,
  answer: 7600 <= maxApart(500, 10) ? 0 : 7600 <= maxApart(500, 0) ? 1 : 2,
  why: 'Even counting a satellite right at the horizon, stations more than about ' + (Math.round(maxApart(500, 0) / 10) * 10).toLocaleString('en-US') + ' km apart never see a satellite 500 km up at the same moment. It has to visit them one after the other.',
});
