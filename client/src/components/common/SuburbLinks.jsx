import { Link } from 'react-router-dom';
import { AREAS } from '../../data/areasData';
import { SUBURB_PAGES, suburbPath } from '../../data/suburbsData';

/** A suburb name that links to its own page when it has one. */
export const SuburbTag = ({ name, className = '' }) => {
  const path = suburbPath(name);
  const base = `inline-block rounded-full border border-orange-100 px-2.5 py-1 text-xs ${className}`;
  return path
    ? <Link to={path} className={`${base} font-semibold text-orange-700 underline underline-offset-2 hover:border-orange-400`}>{name}</Link>
    : <span className={`${base} text-neutral-700`}>{name}</span>;
};

/** Links to every suburb page, grouped by region. */
const SuburbLinks = ({ title, except }) => (
  <section className="section bg-white border-t border-neutral-100" aria-labelledby="suburb-links-heading">
    <div className="container-custom">
      <h2 id="suburb-links-heading" className="section-title">{title}</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {AREAS.map((area) => (
          <div key={area.path}>
            <h3 className="mb-3 text-lg font-bold">
              <Link to={area.path} className="text-neutral-900 hover:text-orange-700">{area.name === 'Brisbane' ? 'Brisbane and Logan' : area.name}</Link>
            </h3>
            <ul className="grid grid-cols-2 gap-x-4">
              {SUBURB_PAGES.filter((s) => s.region === area.name && s.name !== except).map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="inline-block py-1.5 text-orange-700 underline underline-offset-4 hover:text-orange-900">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SuburbLinks;
