import r2wc from '@r2wc/react-to-web-component';
import { Day00 } from '@repo/react/day-00';

// Without a `shadow` option the element renders into the light DOM, where the page's Tailwind applies.
customElements.define('react-day-00', r2wc(Day00, { props: { label: 'string', max: 'number' } }));
