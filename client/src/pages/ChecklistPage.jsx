import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import EstimateCTA from '../components/common/EstimateCTA';
import CTABanner from '../components/home/CTABanner';
import { EXTRA_PRICES } from '../data/pricesData';
import { generateBreadcrumbSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';
import {
  BEFORE_CLEAN,
  CHECKLIST_AREAS,
  EVERY_ROOM,
  EXTRA_TASKS,
  GUARANTEE_STEPS,
  IMPORTANT_NOTES,
  NOT_COVERED,
  RETURN_VISIT,
} from '../data/checklistData';

const STATS = [
  { value: String(CHECKLIST_AREAS.length), label: 'areas of the home covered' },
  { value: '7 days', label: 'to report a cleaning issue' },
  { value: 'Free', label: 're-clean of agreed items' },
];

const GUIDES = [
  { to: '/blog/how-to-get-your-bond-back-queensland', label: 'How to get your bond back in Queensland' },
  { to: '/blog/failed-exit-inspection-cleaning-what-to-do', label: 'Failed your exit inspection? What to do next' },
  { to: '/blog/spots-everyone-forgets-when-moving-out', label: 'Spots everyone forgets when moving out' },
];

const Tick = () => (
  <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

const TickList = ({ items, className = '' }) => (
  <ul className={className || 'space-y-2.5'}>
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-neutral-700 text-sm leading-relaxed">
        <Tick />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const ChecklistPage = () => (
  <>
    <SEOHead
      title="Bond Cleaning Checklist Brisbane, Logan & Gold Coast"
      description="See exactly what our bond clean includes, room by room: kitchen, bathrooms, bedrooms, laundry, garage and more, plus optional extras and what is not covered."
      keywords={[
        'bond cleaning checklist',
        'end of lease cleaning checklist',
        'bond cleaning checklist Brisbane',
        'bond cleaning checklist Logan',
        'bond cleaning checklist Gold Coast',
        'bond cleaning checklist Sunshine Coast',
      ]}
      ogImage="https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/cda-bond-07.jpg"
      canonical="/checklist"
      structuredData={[generateBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Cleaning Checklist', path: '/checklist' },
      ])]}
    />

    <main>
      {/* Hero */}
      <div className="page-hero print:!bg-none print:!p-0">
        <div className="absolute inset-0 overflow-hidden print:hidden">
          <img
            src={publicAsset('/images/BondEnd of lease/cda-bond-07.jpg')}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        <div className="container-custom relative z-10 text-center text-white print:text-black">
          <nav aria-label="Breadcrumb" className="mb-5 print:hidden">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/85">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white" aria-current="page">Checklist</li>
            </ol>
          </nav>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Bond Cleaning Checklist</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8 print:text-black">
            Everything we clean, room by room, so you know what to expect before you hand back the keys.
          </p>
          <div className="print:hidden">
            <EstimateCTA onDark>
              <button type="button" onClick={() => window.print()} className="btn-outline btn-lg">Print or save as PDF</button>
            </EstimateCTA>
          </div>
          <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5 print:hidden">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end rounded-2xl border border-white/25 bg-black/35 px-2 py-4 sm:p-5">
                <dt className="mt-1 text-xs text-white/90 sm:text-sm">{s.label}</dt>
                <dd className="text-xl font-bold sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Room-by-room checklist */}
      <section className="section bg-neutral-50" aria-labelledby="included-heading">
        <div className="container-custom">
          <h2 id="included-heading" className="section-title text-center">What&apos;s included</h2>

          <nav aria-label="Jump to an area" className="mt-8 mb-10 print:hidden">
            <ul className="flex flex-wrap justify-center gap-2">
              {CHECKLIST_AREAS.map((area) => (
                <li key={area.id}>
                  <a
                    href={`#${area.id}`}
                    className="inline-block px-4 py-2.5 rounded-full bg-white border border-orange-200 text-sm font-medium text-neutral-700 hover:bg-orange-50 hover:text-orange-700 transition-colors"
                  >
                    {area.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mb-6 rounded-2xl border border-orange-200 bg-orange-50 p-6 md:p-8">
            <h3 className="mb-4 text-xl font-bold text-neutral-900">In every room</h3>
            <TickList items={EVERY_ROOM} className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2" />
          </div>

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
                <TickList items={area.items} />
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
        <div className="container-custom max-w-5xl">
          <h2 id="extras-heading" className="section-title">Optional extras</h2>
          <p className="section-subtitle">Add any of these to your clean. Additional charges apply.</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="mb-2 text-lg font-bold text-neutral-900">Extras with a set price</h3>
              <ul>
                {EXTRA_PRICES.filter((x) => x.id !== 'wall').map((x) => (
                  <li key={x.id} className="flex items-baseline justify-between gap-4 border-t border-neutral-200 py-3.5">
                    <span className="font-semibold text-neutral-900">{x.title}</span>
                    <span className="whitespace-nowrap font-bold text-orange-700">${x.price} <span className="text-sm font-medium text-neutral-600">per {x.unit}</span></span>
                  </li>
                ))}
              </ul>
              <Link to="/bond-cleaning-prices" className="mt-4 inline-block py-1 font-semibold text-orange-700 underline underline-offset-4 print:hidden">See the full price list</Link>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-neutral-900">Priced for your home</h3>
              <ul>
                {EXTRA_TASKS.map((task) => (
                  <li key={task} className="flex items-start gap-3 border-t border-neutral-200 py-3.5 text-sm leading-relaxed text-neutral-800">
                    <span className="mt-0.5 text-lg font-bold leading-none text-orange-700" aria-hidden="true">+</span>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Not covered */}
      <section className="section bg-neutral-50" aria-labelledby="not-covered-heading">
        <div className="container-custom max-w-5xl">
          <h2 id="not-covered-heading" className="section-title">What is not covered</h2>
          <dl className="mt-8 grid md:grid-cols-2 gap-6">
            {NOT_COVERED.map((item) => (
              <div key={item.title} className="break-inside-avoid p-6 rounded-2xl bg-white border border-neutral-200">
                <dt className="font-bold text-neutral-800 mb-2">{item.title}</dt>
                <dd className="text-sm text-neutral-600 leading-relaxed">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Guarantee */}
      <section className="section bg-white" aria-labelledby="guarantee-heading">
        <div className="container-custom max-w-5xl">
          <h2 id="guarantee-heading" className="section-title">How our bond-back guarantee works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {GUARANTEE_STEPS.map((step, i) => (
              <li key={step.title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 mb-2 text-lg font-bold text-neutral-900">{step.title}</h3>
                <p className="leading-relaxed text-neutral-600">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 p-6 rounded-2xl bg-orange-50 border border-orange-200">
            <h3 className="font-bold text-neutral-800 text-lg mb-3">Our free return visit</h3>
            {RETURN_VISIT.map((text) => (
              <p key={text} className="text-neutral-700 leading-relaxed mb-3 last:mb-0">{text}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Before the clean and notes */}
      <section className="section bg-neutral-50" aria-labelledby="before-heading">
        <div className="container-custom max-w-5xl grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="before-heading" className="text-3xl font-bold text-neutral-900 mb-6">Before your clean</h2>
            <TickList items={BEFORE_CLEAN} className="space-y-3.5" />
            <h3 className="mt-10 mb-3 text-lg font-bold text-neutral-900 print:hidden">Helpful guides</h3>
            <ul className="print:hidden">
              {GUIDES.map((g) => (
                <li key={g.to}><Link to={g.to} className="inline-block py-1.5 text-orange-700 underline underline-offset-4 hover:text-orange-900">{g.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-neutral-900 mb-1">Important notes</h2>
            <dl className="divide-y divide-neutral-200">
              {IMPORTANT_NOTES.map((note) => (
                <div key={note.title} className="py-5">
                  <dt className="font-bold text-neutral-800 mb-1">{note.title}</dt>
                  <dd className="text-sm text-neutral-600 leading-relaxed">{note.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="print:hidden"><CTABanner /></div>
    </main>
  </>
);

export default ChecklistPage;
