import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import CTABanner from '../components/home/CTABanner';
import { BRAND } from '../utils/constants';
import { generateBreadcrumbSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';
import {
  CHECKLIST_AREAS,
  EXTRA_TASKS,
  IMPORTANT_NOTES,
  NOT_COVERED,
  RETURN_VISIT,
} from '../data/checklistData';

const Tick = () => (
  <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const ChecklistPage = () => {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Cleaning Checklist', path: '/checklist' },
  ]);

  return (
    <>
      <SEOHead
        title="Bond Cleaning Checklist Brisbane, Gold Coast & Sunshine Coast"
        description="See exactly what our bond clean includes, room by room: kitchen, bathrooms, bedrooms, laundry, garage and more, plus optional extras and what is not covered."
        keywords={[
          'bond cleaning checklist',
          'end of lease cleaning checklist',
          'bond cleaning checklist Brisbane',
          'bond cleaning checklist Gold Coast',
          'bond cleaning checklist Sunshine Coast',
        ]}
        ogImage="https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/cda-bond-07.jpg"
        canonical="/checklist"
        structuredData={[breadcrumb]}
      />

      <main>
        {/* Hero */}
        <div className="page-hero">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={publicAsset('/images/BondEnd of lease/cda-bond-07.jpg')}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
          </div>
          <div className="container-custom relative z-10 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Bond Cleaning Checklist</h1>
            <p className="text-white/85 text-lg max-w-2xl mx-auto mb-8">
              Everything we clean, room by room, so you know what to expect before you hand back the keys.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-quote" className="btn-primary btn-lg">Get Free Quote</Link>
              <a href={BRAND.phoneHref.primary} className="btn-outline btn-lg">📞 {BRAND.phone.primary}</a>
            </div>
            <nav aria-label="Breadcrumb" className="mt-6">
              <ol className="flex items-center justify-center gap-2 text-sm text-white/70">
                <li><Link to="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white" aria-current="page">Checklist</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Room-by-room checklist */}
        <section className="section bg-neutral-50" aria-labelledby="included-heading">
          <div className="container-custom">
            <h2 id="included-heading" className="section-title text-center">What&apos;s Included</h2>

            <nav aria-label="Jump to an area" className="mt-8 mb-10">
              <ul className="flex flex-wrap justify-center gap-2">
                {CHECKLIST_AREAS.map((area) => (
                  <li key={area.id}>
                    <a
                      href={`#${area.id}`}
                      className="inline-block px-4 py-2 rounded-full bg-white border border-orange-200 text-sm font-medium text-neutral-700 hover:bg-orange-50 hover:text-orange-700 transition-colors"
                    >
                      {area.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:columns-2 gap-6">
              {CHECKLIST_AREAS.map((area) => (
                <article
                  key={area.id}
                  id={area.id}
                  className="scroll-mt-24 break-inside-avoid mb-6 p-6 rounded-2xl bg-white border border-neutral-200 shadow-soft"
                >
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-orange-100">
                    <span className="text-3xl" aria-hidden="true">{area.icon}</span>
                    <div>
                      <h3 className="text-xl font-bold text-neutral-800">{area.title}</h3>
                      {area.subtitle && <p className="text-sm text-neutral-500">{area.subtitle}</p>}
                    </div>
                  </div>
                  <ul className="space-y-2.5">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-neutral-700 text-sm leading-relaxed">
                        <Tick />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {area.note && (
                    <p className="mt-4 p-4 rounded-xl bg-orange-50 text-sm text-neutral-700 leading-relaxed">{area.note}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Optional extras */}
        <section className="section bg-white" aria-labelledby="extras-heading">
          <div className="container-custom max-w-4xl">
            <h2 id="extras-heading" className="section-title">Optional Extras</h2>
            <p className="section-subtitle">
              Extra cleaning tasks can be added upon request. Additional charges apply.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-4">
              {EXTRA_TASKS.map((task) => (
                <li key={task} className="flex items-start gap-3 p-4 rounded-xl bg-orange-50 border border-orange-100 text-sm text-neutral-700 leading-relaxed">
                  <span className="text-orange-700 font-bold text-lg leading-none mt-0.5" aria-hidden="true">+</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Not covered */}
        <section className="section bg-neutral-50" aria-labelledby="not-covered-heading">
          <div className="container-custom max-w-4xl">
            <h2 id="not-covered-heading" className="section-title">What Is Not Covered?</h2>
            <dl className="mt-8 grid md:grid-cols-2 gap-6">
              {NOT_COVERED.map((item) => (
                <div key={item.title} className="p-6 rounded-2xl bg-white border border-neutral-200">
                  <dt className="font-bold text-neutral-800 mb-2">{item.title}</dt>
                  <dd className="text-sm text-neutral-600 leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Important notes */}
        <section className="section bg-white" aria-labelledby="notes-heading">
          <div className="container-custom max-w-4xl">
            <h2 id="notes-heading" className="section-title">Important Notes</h2>
            <dl className="mt-8 divide-y divide-neutral-200">
              {IMPORTANT_NOTES.map((note) => (
                <div key={note.title} className="py-5">
                  <dt className="font-bold text-neutral-800 mb-1">{note.title}</dt>
                  <dd className="text-neutral-600 leading-relaxed">{note.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 p-6 rounded-2xl bg-orange-50 border border-orange-200">
              <h3 className="font-bold text-neutral-800 text-lg mb-3">Our free return visit</h3>
              {RETURN_VISIT.map((text) => (
                <p key={text} className="text-neutral-700 leading-relaxed mb-3 last:mb-0">{text}</p>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
      </main>
    </>
  );
};

export default ChecklistPage;
