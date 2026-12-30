import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import EstimateCTA from '../components/common/EstimateCTA';
import SuburbLinks from '../components/common/SuburbLinks';
import PriceEstimator from '../components/home/PriceEstimator';
import QuickQuoteForm from '../components/home/QuickQuoteForm';
import {
  EXTRA_PRICES,
  FIXED_VS_HOURLY,
  HOME_PRICES,
  INCLUDED_GROUPS,
  PRICE_FACTORS,
  PRICE_FAQS,
  PRICE_STATEMENT,
  PRICE_VARIES,
  QUOTE_QUESTIONS,
} from '../data/pricesData';
import { BRAND, SERVICE_OPTIONS } from '../utils/constants';
import { generateBreadcrumbSchema, generateFAQSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';

const SITE = 'https://cleaningduckaustralia.com.au';
const PATH = '/bond-cleaning-prices';
const INCLUDED = ['Oven, stovetop and range hood', 'Cupboards inside and out', 'Windows, tracks and sills', 'Free re-clean guarantee'];
const PROMISES = ['100% Bond-Back Guarantee', 'GST included', 'Open 7 days', 'Price confirmed before you book'];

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

const PricesPage = () => {
  const [quote, setQuote] = useState({ summary: '', beds: '' });

  const startQuote = (next) => {
    setQuote(next);
    document.getElementById('quick-quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  const quotePackage = (h) => startQuote({
    beds: h.beds,
    summary: `Your selection: ${h.title}${h.price ? `, ${h.detail}` : ''} bond clean. ${h.price ? `Estimate: $${h.price} including GST.` : 'Custom quote needed.'}`,
  });

  return (
    <>
      <SEOHead
        title="Bond Cleaning Prices Brisbane | From $450 Including GST"
        description="Bond cleaning price list for Brisbane, Logan, the Gold Coast and Sunshine Coast: 1 bed $450, 2 bed $550, 3 bed $650, 4 bed $750, including GST."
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
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Clear prices by home size across Brisbane, Logan, the Gold Coast and Sunshine Coast. GST is already included.
            </p>
            <EstimateCTA onDark />
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white">
              {PROMISES.map((p) => <li key={p}><span className="mr-1.5 text-orange-300" aria-hidden="true">✓</span>{p}</li>)}
            </ul>
          </div>
        </div>

        <section className="section bg-white" aria-labelledby="packages-heading">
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
                  <button type="button" onClick={() => quotePackage(h)} className="btn-outline-primary w-full mt-auto">
                    {h.price ? `Book a ${h.title.toLowerCase()} clean` : 'Ask for a quote'}
                  </button>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-3xl mx-auto rounded-2xl border border-orange-200 bg-orange-50 px-6 py-4 text-center font-semibold text-neutral-900">
              {PRICE_VARIES}
            </p>
            <p className="mt-4 max-w-3xl mx-auto text-center text-neutral-700 leading-relaxed">{PRICE_STATEMENT}</p>
          </div>
        </section>

        <PriceEstimator onQuote={startQuote} />
        <QuickQuoteForm estimate={quote.summary} defaultService={SERVICE_OPTIONS[0]} defaultBedrooms={quote.beds} />

        <section className="section bg-white" aria-labelledby="list-heading">
          <div className="container-custom max-w-5xl">
            <h2 id="list-heading" className="section-title">Full price list</h2>
            <div className="mt-8 grid gap-10 lg:grid-cols-2">
              <table className="w-full self-start text-left">
                <caption className="pb-3 text-left text-lg font-bold text-neutral-900">Bond cleaning</caption>
                <thead className="sr-only"><tr><th scope="col">Home</th><th scope="col">Price</th></tr></thead>
                <tbody>
                  {HOME_PRICES.map((h) => (
                    <tr key={h.id} className="border-t border-neutral-200">
                      <th scope="row" className="py-3 pr-4 font-semibold text-neutral-900">
                        {h.title}{h.price && <span className="block text-sm font-normal text-neutral-600">{h.detail}</span>}
                      </th>
                      <td className="py-3 text-right font-bold text-orange-700 whitespace-nowrap">{h.price ? `$${h.price}` : 'Custom quote'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="w-full self-start text-left">
                <caption className="pb-3 text-left text-lg font-bold text-neutral-900">Optional extras</caption>
                <thead className="sr-only"><tr><th scope="col">Extra</th><th scope="col">Price</th></tr></thead>
                <tbody>
                  {EXTRA_PRICES.map((x) => (
                    <tr key={x.id} className="border-t border-neutral-200">
                      <th scope="row" className="py-3 pr-4 font-semibold text-neutral-900">
                        {x.title}<span className="block text-sm font-normal text-neutral-600">{x.note}</span>
                      </th>
                      <td className="py-3 text-right font-bold text-orange-700 whitespace-nowrap">
                        ${x.price} <span className="text-sm font-medium text-neutral-600">per {x.unit}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-sm text-neutral-600">All prices are in Australian dollars and include GST. {PRICE_VARIES}</p>
          </div>
        </section>

        <section className="section bg-neutral-50" aria-labelledby="included-heading">
          <div className="container-custom">
            <h2 id="included-heading" className="section-title">What&apos;s included in every bond clean</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {INCLUDED_GROUPS.map((g) => (
                <div key={g.title}>
                  <h3 className="border-b-2 border-orange-600 pb-2 text-lg font-bold text-neutral-900">{g.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-2.5"><span className="text-green-700 font-bold" aria-hidden="true">✓</span>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link to="/checklist" className="btn-outline-primary mt-10">See the full checklist</Link>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="factors-heading">
          <div className="container-custom max-w-5xl">
            <h2 id="factors-heading" className="section-title">What can change the price</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {PRICE_FACTORS.map((f) => (
                <div key={f.title}>
                  <h3 className="mb-2 text-lg font-bold text-neutral-900">{f.title}</h3>
                  <p className="leading-relaxed text-neutral-600">{f.text}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-16 text-3xl font-bold text-neutral-900">Fixed price or hourly rate?</h2>
            <p className="mt-3 max-w-3xl text-neutral-600">We quote a fixed price, so you know the cost before the day.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-orange-600 text-neutral-900">
                    <th scope="col" className="py-3 pr-4"><span className="sr-only">Compare</span></th>
                    <th scope="col" className="py-3 pr-4 text-base">Our fixed price</th>
                    <th scope="col" className="py-3 text-base">Typical hourly rate</th>
                  </tr>
                </thead>
                <tbody>
                  {FIXED_VS_HOURLY.map((r) => (
                    <tr key={r.point} className="border-b border-neutral-200 align-top">
                      <th scope="row" className="py-4 pr-4 font-semibold text-neutral-900">{r.point}</th>
                      <td className="py-4 pr-4 text-neutral-800">{r.fixed}</td>
                      <td className="py-4 text-neutral-600">{r.hourly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="mt-16 text-3xl font-bold text-neutral-900">Four questions to ask when you compare quotes</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {QUOTE_QUESTIONS.map((q) => <li key={q} className="border-t border-neutral-200 py-4 text-neutral-800">{q}</li>)}
            </ul>
            <p className="mt-4 text-neutral-700">
              Read more about{' '}
              <Link to="/blog/bond-cleaning-cost-brisbane" className="text-orange-700 underline underline-offset-4">what changes the price of a bond clean</Link>.
            </p>
          </div>
        </section>

        <section className="section bg-neutral-50" aria-labelledby="price-faq-heading">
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
          </div>
        </section>

        <SuburbLinks title="Bond cleaning in your suburb" />
      </main>
    </>
  );
};

export default PricesPage;
