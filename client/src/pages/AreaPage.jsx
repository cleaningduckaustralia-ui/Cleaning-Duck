import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import EstimateCTA from '../components/common/EstimateCTA';
import { SuburbTag } from '../components/common/SuburbLinks';
import ServiceAreaMap from '../components/common/ServiceAreaMap';
import QuoteFormSection from '../components/home/QuoteFormSection';
import { AREAS } from '../data/areasData';
import { generateBreadcrumbSchema, generateFAQSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';

const SITE = 'https://cleaningduckaustralia.com.au';

const AreaPage = ({ area }) => {
  const heading = `Bond Cleaning ${area.name}`;
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: heading,
    serviceType: 'Bond cleaning',
    description: area.description,
    url: `${SITE}${area.path}`,
    provider: { '@id': `${SITE}/#business` },
    areaServed: { '@type': 'Place', name: `${area.name}, Queensland, Australia` },
  };

  return (
    <>
      <SEOHead
        title={area.title}
        description={area.description}
        keywords={[`bond cleaning ${area.name}`, `end of lease cleaning ${area.name}`, `bond cleaning prices ${area.name}`]}
        ogImage={area.image}
        canonical={area.path}
        structuredData={[
          generateBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: heading, path: area.path },
          ]),
          serviceSchema,
          generateFAQSchema(area.faqs),
        ]}
      />

      <main>
        <div className="page-hero">
          <div className="absolute inset-0 overflow-hidden">
            <img src={publicAsset(area.image)} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          </div>
          <div className="container-custom relative z-10 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{heading}</h1>
            <p className="text-white/90 text-lg max-w-3xl mx-auto mb-8">{area.intro}</p>
            <EstimateCTA onDark />
          </div>
        </div>

        <section className="section bg-white">
          <div className="container-custom max-w-5xl">
            <h2 className="section-title">{area.localTitle}</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-8">
              {area.local.map((item) => (
                <div key={item.title}>
                  <h3 className="font-bold text-neutral-800 text-lg mb-2">{item.title}</h3>
                  <p className="text-neutral-600 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-neutral-50">
          <div className="container-custom max-w-5xl grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">What&apos;s included</h2>
              <p className="text-neutral-600 leading-relaxed mb-4">
                Kitchen and oven, bathrooms, bedrooms, living areas, laundry, windows and tracks, skirting boards,
                switches, fans, air-con filters and floors. A balcony or garage sweep is included if you have one.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/checklist" className="btn-outline-primary">See the full checklist</Link>
                <Link to="/bond-cleaning-prices" className="btn-outline-primary">See prices</Link>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Suburbs we clean</h2>
              <p className="text-neutral-600 leading-relaxed">
                Pick a suburb for local details, or ask us about yours.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {area.suburbs.map((name) => <li key={name}><SuburbTag name={name} className="bg-white !px-3 !py-1.5 !text-sm" /></li>)}
              </ul>
            </div>
          </div>
          <div className="container-custom mt-12">
            <ServiceAreaMap region={area.name} />
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-custom max-w-3xl">
            <h2 className="section-title mb-8">{area.name} bond cleaning questions</h2>
            <dl className="space-y-6">
              {area.faqs.map((f) => (
                <div key={f.question}>
                  <dt className="font-bold text-neutral-800 mb-1">{f.question}</dt>
                  <dd className="text-neutral-600 leading-relaxed">{f.answer}</dd>
                </div>
              ))}
            </dl>
            <h2 className="text-2xl font-bold text-neutral-900 mt-12 mb-4">Helpful guides</h2>
            <ul className="space-y-2">
              {area.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="text-orange-700 underline underline-offset-4 hover:text-orange-800">{r.label}</Link>
                </li>
              ))}
              {AREAS.filter((a) => a.path !== area.path).map((a) => (
                <li key={a.path}>
                  <Link to={a.path} className="text-orange-700 underline underline-offset-4 hover:text-orange-800">
                    Bond cleaning {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <QuoteFormSection />
      </main>
    </>
  );
};

export default AreaPage;
