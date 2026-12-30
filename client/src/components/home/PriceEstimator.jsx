import { useState } from 'react';
import { BATHROOMS_INCLUDED, EXTRA_PRICES, HOME_PRICES, PRICE_VARIES } from '../../data/pricesData';
import { BRAND } from '../../utils/constants';

const MAX_EXTRAS = 30;
const BATHROOM_CHOICES = [1, 2, 3];
const bathroomLabel = (n) => (n > BATHROOMS_INCLUDED ? `${n} or more` : String(n));

const Choice = ({ name, checked, onChange, children }) => (
  <label
    className={`flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 bg-white px-2 text-center font-semibold text-neutral-900 focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 ${
      checked ? 'border-orange-600 bg-orange-50' : 'border-neutral-200 hover:border-orange-300'
    }`}
  >
    <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
    {children}
  </label>
);

// Instant price calculator, shown on the home page and the prices page.
// `onQuote({ summary, beds })` passes the choices to the quote form on the same page.
const PriceEstimator = ({ onQuote }) => {
  const [beds, setBeds] = useState(2);
  const [baths, setBaths] = useState(1);
  const [counts, setCounts] = useState({});

  const home = HOME_PRICES.find((h) => h.beds === beds);
  const price = baths > BATHROOMS_INCLUDED ? null : home.price;
  const chosen = EXTRA_PRICES.filter((x) => counts[x.id]);
  const extras = chosen.reduce((sum, x) => sum + x.price * counts[x.id], 0);
  const total = price && price + extras;

  const step = (id, by) =>
    setCounts((c) => ({ ...c, [id]: Math.min(MAX_EXTRAS, Math.max(0, (c[id] || 0) + by)) }));

  const askForQuote = () => {
    const parts = [
      `${home.title}, ${bathroomLabel(baths)} bathroom${baths > 1 ? 's' : ''} bond clean`,
      ...chosen.map((x) => `${x.title} x ${counts[x.id]}`),
    ];
    onQuote({
      summary: `Your selection: ${parts.join(' + ')}. ${total ? `Estimate: $${total} including GST.` : 'Custom quote needed.'}`,
      beds,
    });
  };

  return (
    <section className="section bg-neutral-50 scroll-mt-16" id="estimate" aria-labelledby="estimate-heading">
      <div className="container-custom max-w-5xl">
        <h2 id="estimate-heading" className="section-title">Get an instant estimate</h2>
        <p className="mt-3 text-neutral-600">Choose your home and any extras to see your bond clean price straight away.</p>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-5">
          <div className="space-y-7 lg:col-span-3">
            <fieldset>
              <legend className="mb-3 font-semibold text-neutral-900">Bedrooms</legend>
              <div className="grid grid-cols-6 gap-2 sm:gap-3">
                {HOME_PRICES.map((h) => (
                  <Choice key={h.id} name="estimate-bedrooms" checked={beds === h.beds} onChange={() => setBeds(h.beds)}>{h.beds}</Choice>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 font-semibold text-neutral-900">Bathrooms</legend>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {BATHROOM_CHOICES.map((n) => (
                  <Choice key={n} name="estimate-bathrooms" checked={baths === n} onChange={() => setBaths(n)}>{bathroomLabel(n)}</Choice>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-1 font-semibold text-neutral-900">Extras</legend>
              {EXTRA_PRICES.map((x) => (
                <div key={x.id} className="flex items-center justify-between gap-4 border-b border-neutral-200 py-3">
                  <span className="text-sm text-neutral-800">{x.title} <span className="block text-xs text-neutral-600">${x.price} per {x.unit}</span></span>
                  <span className="flex items-center gap-2">
                    <button type="button" onClick={() => step(x.id, -1)} disabled={!counts[x.id]} aria-label={`Remove one: ${x.title}`} className="h-11 w-11 rounded-xl border border-neutral-300 bg-white text-xl disabled:opacity-40">−</button>
                    <output className="w-8 text-center font-semibold tabular-nums" aria-label={`${x.title}, number of ${x.unit}s`}>{counts[x.id] || 0}</output>
                    <button type="button" onClick={() => step(x.id, 1)} aria-label={`Add one: ${x.title}`} className="h-11 w-11 rounded-xl border border-neutral-300 bg-white text-xl">+</button>
                  </span>
                </div>
              ))}
            </fieldset>
          </div>

          <div className="rounded-3xl border border-orange-200 bg-white p-7 shadow-soft lg:sticky lg:top-24 lg:col-span-2">
            <p className="text-sm font-semibold text-neutral-600">Your estimate</p>
            <p className="mt-1 text-4xl font-bold text-orange-700" aria-live="polite">{total ? `$${total}` : 'Custom quote'}</p>
            {total && <p className="text-sm text-neutral-600">including GST</p>}
            <ul className="mt-5 space-y-2 text-sm text-neutral-700">
              <li className="flex justify-between gap-4"><span>{home.title} bond clean</span><span>{price ? `$${price}` : 'Quoted'}</span></li>
              {chosen.map((x) => (
                <li key={x.id} className="flex justify-between gap-4"><span>{x.title} × {counts[x.id]}</span><span>${x.price * counts[x.id]}</span></li>
              ))}
            </ul>
            <button type="button" onClick={askForQuote} className="btn-primary mt-6 w-full">Get this quoted</button>
            <p className="mt-4 text-center text-sm text-neutral-600">
              Or call us directly:{' '}
              <a href={BRAND.phoneHref.primary} className="inline-block py-1 font-bold text-orange-700 underline underline-offset-4">{BRAND.phone.primary}</a>
            </p>
            <p className="mt-4 border-t border-neutral-200 pt-4 text-xs leading-relaxed text-neutral-600">{PRICE_VARIES} We confirm your price before you book.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceEstimator;
