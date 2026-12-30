import { Link } from 'react-router-dom';
import { BRAND, ESTIMATE_PATH } from '../../utils/constants';

// The main button used across the site: instant estimate, with the phone number under it.
// `children` go beside the button. Use `onDark` over photos and coloured backgrounds.
const EstimateCTA = ({ onDark = false, align = 'center', buttonClass = 'btn-primary btn-lg', children }) => (
  <div className={`flex flex-col gap-4 ${align === 'center' ? 'items-center text-center' : 'items-start'}`}>
    <div className={`flex w-full flex-col gap-4 sm:w-auto sm:flex-row ${align === 'center' ? 'items-center justify-center' : ''}`}>
      <Link to={ESTIMATE_PATH} className={buttonClass}>Get an Instant Estimate</Link>
      {children}
    </div>
    <p className={onDark ? 'text-white/90' : 'text-neutral-600'}>
      Or call us directly:{' '}
      <a
        href={BRAND.phoneHref.primary}
        className={`inline-block py-1 font-bold underline underline-offset-4 ${onDark ? 'text-white' : 'text-orange-700'}`}
      >
        {BRAND.phone.primary}
      </a>
    </p>
  </div>
);

export default EstimateCTA;
