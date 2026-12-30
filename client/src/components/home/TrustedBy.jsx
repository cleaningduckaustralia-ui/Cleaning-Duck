import { AGENCIES } from '../../data/agenciesData';
import { publicAsset } from '../../utils/pathHelpers';

// The list is repeated so the strip always fills wide screens and loops without a gap.
const COPIES = 6;

const TrustedBy = () => (
  <section className="bg-white border-b border-neutral-200" aria-labelledby="trusted-by-heading">
    <div className="container-custom py-7 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
      <h2
        id="trusted-by-heading"
        className="flex-shrink-0 text-center md:text-left text-xs font-bold uppercase tracking-[0.14em] leading-relaxed text-neutral-600 md:w-64 md:border-r md:border-neutral-200 md:pr-6"
      >
        Trusted by tenants of Brisbane&apos;s leading agencies
      </h2>
      <div className="trusted-strip overflow-hidden flex-1 min-w-0">
        <div className="marquee-track marquee-reverse flex" style={{ '--duration': '60s' }}>
          {Array.from({ length: COPIES }, (_, copy) => (
            <ul key={copy} className="flex flex-shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
              {AGENCIES.map(({ name, logo, width, height }) => (
                <li key={name} className="flex items-center flex-shrink-0 px-6 md:px-9 text-xl md:text-2xl font-semibold text-neutral-700 whitespace-nowrap">
                  {logo
                    ? <img src={publicAsset(logo, 400)} alt={copy ? '' : name} width={width} height={height} style={{ width, height }} className="max-w-none object-cover rounded" />
                    : name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrustedBy;
