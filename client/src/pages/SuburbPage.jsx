import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import EstimateCTA from '../components/common/EstimateCTA';
import ServiceAreaMap from '../components/common/ServiceAreaMap';
import SuburbLinks, { SuburbTag } from '../components/common/SuburbLinks';
import QuoteFormSection from '../components/home/QuoteFormSection';
import { AREAS } from '../data/areasData';
import { HOME_PRICES, PRICE_VARIES } from '../data/pricesData';
import { generateBreadcrumbSchema, generateFAQSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';

const SITE = 'https://cleaningduckaustralia.com.au';

const OTHER_SERVICES = [
  { to: '/services/post-construction-cleaning', label: 'Post construction cleaning' },
  { to: '/services/pre-sale-cleaning', label: 'Pre sale cleaning' },
  { to: '/services/carpet-cleaning', label: 'Carpet cleaning' },
  { to: '/services/upholstery-cleaning', label: 'Upholstery cleaning' },
];

const SuburbPage = ({ suburb }) => {
  const { name, path } = suburb;
  const area = AREAS.find((a) => a.name === suburb.region);
  const heading = `Bond Cleaning ${name}`;

  return (
    <>
      <SEOHead
        title={`${heading} | End of Lease Cleaners`}
        description={suburb.description}
        keywords={[`bond cleaning ${name}`, `end of lease cleaning ${name}`, `cleaners ${name}`, `bond cleaners near ${name}`]}
        ogImage={suburb.image}
        canonical={path}
        structuredData={[
          generateBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: `Bond Cleaning ${area.name}`, path: area.path },
            { name: heading, path },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: heading,
            serviceType: 'Bond cleaning',
            description: suburb.description,
            url: `${SITE}${path}`,
            provider: { '@id': `${SITE}/#business` },
            areaServed: { '@type': 'Place', name: `${name}, Queensland, Australia` },
          },
          generateFAQSchema(suburb.faqs),
        ]}
      />

      <main>
        <div className="page-hero">
          <div className="absolute inset-0 overflow-hidden">
            <img src={publicAsset(suburb.image, 1600)} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/50" />
          </div>
          <div className="container-custom relative z-10 text-center text-white">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/85">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to={area.path} className="hover:text-white">{area.name}</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white" aria-current="page">{name}</li>
              </ol>
            </nav>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{heading}</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto mb-8">{suburb.intro}</p>
            <EstimateCTA onDark />
          </div>
        </div>

        <section className="section bg-white">
          <div className="container-custom max-w-5xl">
            <h2 className="section-title">{suburb.localTitle}</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-8">
              {suburb.local.map((item) => (
                <div key={item.title}>
                  <h3 className="font-bold text-neutral-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-neutral-50">
          <div className="container-custom max-w-5xl grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-5">Prices in {name}</h2>
              <dl>
                {HOME_PRICES.filter((h) => h.price).map((h) => (
                  <div key={h.id} className="flex items-baseline justify-between gap-4 border-t border-neutral-200 py-3">
                    <dt className="font-semibold text-neutral-900">{h.title} <span className="block text-sm font-normal text-neutral-600">{h.detail}</span></dt>
                    <dd className="text-xl font-bold text-orange-700">${h.price}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-neutral-600">Including GST. {PRICE_VARIES}</p>
              <Link to="/bond-cleaning-prices" className="btn-outline-primary mt-6">See the full price list</Link>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-5">What we clean</h2>
              <p className="text-neutral-600 leading-relaxed">
                Kitchen and oven, bathrooms, bedrooms, living areas, laundry, windows and tracks, skirting boards,
                switches, fans, air-con filters and floors. If your property manager or owner reports a cleaning issue
                in writing within 7 days, we return within 3 days and fix it free.
              </p>
              <Link to="/checklist" className="btn-outline-primary mt-5">See the full checklist</Link>
              <h3 className="mt-8 mb-2 font-bold text-neutral-900">Other services in {name}</h3>
              <ul>
                {OTHER_SERVICES.map((s) => (
                  <li key={s.to}>
                    <Link to={s.to} className="inline-block py-1.5 text-orange-700 underline underline-offset-4 hover:text-orange-900">{s.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-custom">
            <h2 className="section-title">{name} and nearby</h2>
            <ul className="mt-5 mb-8 flex flex-wrap gap-2">
              {suburb.nearby.map((n) => <li key={n}><SuburbTag name={n} className="bg-orange-50 !px-4 !py-2 !text-sm" /></li>)}
            </ul>
            <ServiceAreaMap region={area.name} suburb={name} />
          </div>
        </section>

        <section className="section bg-neutral-50">
          <div className="container-custom max-w-3xl">
            <h2 className="section-title mb-8">{name} bond cleaning questions</h2>
            <dl className="space-y-6">
              {suburb.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-bold text-neutral-900 mb-1">{f.question}</dt>
                  <dd className="text-neutral-600 leading-relaxed">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <QuoteFormSection />
        <SuburbLinks title="Other suburbs we clean" except={name} />
      </main>
    </>
  );
};

export default SuburbPage;
