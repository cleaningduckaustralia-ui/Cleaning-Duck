import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import QuickQuoteForm from '../components/home/QuickQuoteForm';
import { EXTRA_PRICES, HOME_PRICES, PRICE_FAQS, PRICE_STATEMENT } from '../data/pricesData';
import { BRAND, SERVICE_OPTIONS } from '../utils/constants';
import { generateBreadcrumbSchema, generateFAQSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';

const SITE = 'https://cleaningduckaustralia.com.au';
const PATH = '/bond-cleaning-prices';
const INCLUDED = ['Oven, stovetop and range hood', 'Cupboards inside and out', 'Windows, tracks and sills', 'Free re-clean guarantee'];
const MAX_EXTRAS = 30;

const priceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Bond Cleaning',
  serviceType: 'Bond cleaning',
  url: `${SITE}${PATH}`,
  provider: { '@id': `${SITE}/#business` },
  areaServed: BRAND.serviceAreas.map((name) => ({ '@type': 'City', name })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Bond cleaning prices',
    itemListElement: HOME_PRICES.filter((h) => h.price).map((h) => ({
      '@type': 'Offer',
      name: `${h.title}, ${h.detail} bond clean`,
      priceSpecification: { '@type': 'PriceSpecification', price: h.price, priceCurrency: 'AUD', valueAddedTaxIncluded: true },
    })),
  },
};

const goToQuote = () => document.getElementById('quick-quote')?.scrollIntoView({ behavior: 'smooth' });

const PricesPage = () => {
  const [homeId, setHomeId] = useState('2-1');
  const [counts, setCounts] = useState({});
  const [estimate, setEstimate] = useState('');
  const [quoteBeds, setQuoteBeds] = useState('');

  const home = HOME_PRICES.find((h) => h.id === homeId);
  const chosen = EXTRA_PRICES.filter((x) => counts[x.id]);
  const extras = chosen.reduce((sum, x) => sum + x.price * counts[x.id], 0);
  const total = home.price && home.price + extras;

  const step = (id, by) =>
    setCounts((c) => ({ ...c, [id]: Math.min(MAX_EXTRAS, Math.max(0, (c[id] || 0) + by)) }));

  const quoteFor = (h, withExtras) => {
    const parts = [`${h.title}${h.price ? `, ${h.detail}` : ''} bond clean`];
    if (withExtras) parts.push(...chosen.map((x) => `${x.title} x ${counts[x.id]}`));
    const amount = h.price && h.price + (withExtras ? extras : 0);
    setEstimate(`Your selection: ${parts.join(' + ')}. ${amount ? `Estimate: $${amount} including GST.` : 'Custom quote needed.'}`);
    setQuoteBeds(h.beds);
    goToQuote();
  };

  return (
    <>
      <SEOHead
        title="Bond Cleaning Prices | From $450 Including GST"
        description="Bond cleaning prices for Brisbane, the Gold Coast and Sunshine Coast: 1 bed $450, 2 bed $550, 3 bed $650, 4 bed $750, all including GST. Estimate yours."
        keywords={['bond cleaning prices', 'bond cleaning prices Brisbane', 'end of lease cleaning prices', 'bond clean cost']}
        ogImage="/images/BondEnd of lease/cda-bond-10.jpg"
        canonical={PATH}
        structuredData={[
          generateBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Prices', path: PATH }]),
          priceSchema,
          generateFAQSchema(PRICE_FAQS),
        ]}
      />

      <main>
        <div className="page-hero">
          <div className="absolute inset-0 overflow-hidden">
            <img src={publicAsset('/images/BondEnd of lease/cda-bond-10.jpg', 1600)} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/50" />
          </div>
          <div className="container-custom relative z-10 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Bond Cleaning Prices</h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Clear prices by home size across Brisbane, the Gold Coast and Sunshine Coast. GST is already included.
            </p>
          </div>
        </div>

        <section className="section bg-neutral-50" aria-labelledby="packages-heading">
          <div className="container-custom">
            <h2 id="packages-heading" className="section-title text-center">Prices by property size</h2>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {HOME_PRICES.map((h) => (
                <article key={h.id} className="flex flex-col rounded-3xl bg-white border border-neutral-200 shadow-soft p-7">
                  <h3 className="text-xl font-bold text-neutral-900">{h.title}</h3>
                  <p className="text-neutral-600 text-sm mt-1">{h.detail}</p>
                  <p className="mt-5 mb-6">
                    <span className="text-4xl font-bold text-orange-700">{h.price ? `$${h.price}` : 'Custom quote'}</span>
                    {h.price && <span className="ml-2 text-sm text-neutral-600">incl. GST</span>}
                  </p>
                  <ul className="space-y-2.5 mb-7 text-sm text-neutral-700">
                    {INCLUDED.map((item) => (
                      <li key={item} className="flex gap-2.5"><span className="text-green-700 font-bold" aria-hidden="true">✓</span>{item}</li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => quoteFor(h, false)} className="btn-outline-primary w-full mt-auto">
                    {h.price ? `Get a ${h.title.toLowerCase()} quote` : 'Ask for a quote'}
                  </button>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-3xl mx-auto text-center text-neutral-700 leading-relaxed">{PRICE_STATEMENT}</p>
            <p className="mt-3 max-w-3xl mx-auto text-center text-sm text-neutral-600">
              Prices are based on a property in average condition. See{' '}
              <Link to="/checklist" className="text-orange-700 underline underline-offset-4">everything included in the clean</Link>.
            </p>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="extras-heading">
          <div className="container-custom max-w-5xl">
            <h2 id="extras-heading" className="section-title">Optional extras</h2>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-12">
              {EXTRA_PRICES.map((x) => (
                <li key={x.id} className="flex items-center gap-4 py-5 border-b border-neutral-200">
                  <span className="text-2xl" aria-hidden="true">{x.icon}</span>
                  <span className="flex-1">
                    <span className="block font-semibold text-neutral-900">{x.title}</span>
                    <span className="block text-sm text-neutral-600">{x.note}</span>
                  </span>
                  <span className="text-right text-orange-700 font-bold text-lg whitespace-nowrap">
                    ${x.price} <span className="text-sm font-medium text-neutral-600">per {x.unit}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section bg-neutral-50" aria-labelledby="calculator-heading">
          <div className="container-custom max-w-5xl">
            <h2 id="calculator-heading" className="section-title">Estimate your price</h2>
            <div className="mt-8 grid lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-3 space-y-8">
                <fieldset>
                  <legend className="font-semibold text-neutral-900 mb-3">Your home</legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {HOME_PRICES.map((h) => (
                      <label
                        key={h.id}
                        className={`cursor-pointer rounded-xl border-2 p-3 bg-white focus-within:ring-2 focus-within:ring-orange-500 focus-within:ring-offset-2 ${homeId === h.id ? 'border-orange-600' : 'border-neutral-200 hover:border-orange-300'}`}
                      >
                        <input type="radio" name="home-size" value={h.id} checked={homeId === h.id} onChange={() => setHomeId(h.id)} className="sr-only" />
                        <span className="block font-semibold text-neutral-900 text-sm">{h.title}</span>
                        <span className="block text-xs text-neutral-600">{h.price ? h.detail : 'Custom quote'}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="font-semibold text-neutral-900 mb-1">Extras</legend>
                  {EXTRA_PRICES.map((x) => (
                    <div key={x.id} className="flex items-center justify-between gap-4 py-3 border-b border-neutral-200">
                      <span className="text-sm text-neutral-800">{x.title} <span className="block text-xs text-neutral-600">${x.price} per {x.unit}</span></span>
                      <span className="flex items-center gap-2">
                        <button type="button" onClick={() => step(x.id, -1)} disabled={!counts[x.id]} aria-label={`Remove one: ${x.title}`} className="w-11 h-11 rounded-xl border border-neutral-300 bg-white text-xl disabled:opacity-40">−</button>
                        <output className="w-8 text-center font-semibold tabular-nums" aria-label={`${x.title}, number of ${x.unit}s`}>{counts[x.id] || 0}</output>
                        <button type="button" onClick={() => step(x.id, 1)} aria-label={`Add one: ${x.title}`} className="w-11 h-11 rounded-xl border border-neutral-300 bg-white text-xl">+</button>
                      </span>
                    </div>
                  ))}
                </fieldset>
              </div>

              <div className="lg:col-span-2 lg:sticky lg:top-24 rounded-3xl bg-white border border-orange-200 shadow-soft p-7">
                <p className="text-sm font-semibold text-neutral-600">Your estimate</p>
                <p className="mt-1 text-4xl font-bold text-orange-700" aria-live="polite">{total ? `$${total}` : 'Custom quote'}</p>
                {total && <p className="text-sm text-neutral-600">including GST</p>}
                <ul className="mt-5 space-y-2 text-sm text-neutral-700">
                  <li className="flex justify-between gap-4"><span>{home.title} bond clean</span><span>{home.price ? `$${home.price}` : 'Quoted'}</span></li>
                  {chosen.map((x) => (
                    <li key={x.id} className="flex justify-between gap-4"><span>{x.title} × {counts[x.id]}</span><span>${x.price * counts[x.id]}</span></li>
                  ))}
                </ul>
                <button type="button" onClick={() => quoteFor(home, true)} className="btn-primary w-full mt-6">Get this quoted</button>
                <p className="mt-4 text-xs text-neutral-600">A guide for standard sizes in average condition. We confirm your price before you book.</p>
              </div>
            </div>
          </div>
        </section>

        <QuickQuoteForm estimate={estimate} defaultService={SERVICE_OPTIONS[0]} defaultBedrooms={quoteBeds} />

        <section className="section bg-white" aria-labelledby="price-faq-heading">
          <div className="container-custom max-w-3xl">
            <h2 id="price-faq-heading" className="section-title mb-8">Price questions</h2>
            <dl className="space-y-6">
              {PRICE_FAQS.map((f) => (
                <div key={f.question}>
                  <dt className="font-bold text-neutral-900 mb-1">{f.question}</dt>
                  <dd className="text-neutral-600 leading-relaxed">{f.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-neutral-700">
              Comparing quotes? Read{' '}
              <Link to="/blog/bond-cleaning-cost-brisbane" className="text-orange-700 underline underline-offset-4">what changes the price of a bond clean</Link>.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default PricesPage;
