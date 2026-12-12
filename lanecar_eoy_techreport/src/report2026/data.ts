import { DATA } from './data.generated';

/** Short aliases used across slides. All values are generated from the raw exports. */
export const LN = DATA.laNecar;
export const FC = DATA.fccs;
export const HW = DATA.hardware;
export { APP_USAGE } from './usage.generated';

export const TABLETS = [
  { location: 'Hackensack', assigned: 47, distributed: 27, pending: 0, rate: 57.45, color: '#184892' },
  { location: 'Glen Gardner', assigned: 6, distributed: 5, pending: 0, rate: 83.33, color: '#12a37c' },
  { location: 'Union City', assigned: 13, distributed: 10, pending: 10, rate: 76.92, color: '#cb3f3e' },
  { location: 'Oxford', assigned: 7, distributed: 2, pending: 0, rate: 28.57, color: '#f1b022' },
];
export const TABLET_TOTAL = TABLETS.reduce((total, { assigned }) => total + assigned, 0);
export const TABLET_DISTRIBUTED = TABLETS.reduce((total, { distributed }) => total + distributed, 0);
export const TABLET_PENDING = TABLETS.reduce((total, { pending }) => total + pending, 0);
export const TABLET_RATE = Number((100 * TABLET_DISTRIBUTED / TABLET_TOTAL).toFixed(2));

export const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
