import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BRAND, ESTIMATE_PATH, SUBURB_REGIONS } from '../../utils/constants';
import { AREAS } from '../../data/areasData';
import { SERVICE_MAPS } from '../../data/serviceMaps';
import { suburbPath } from '../../data/suburbsData';
import { publicAsset } from '../../utils/pathHelpers';

const ORANGE = '#f59331';

const regions = AREAS.map((area) => ({
  area,
  map: SERVICE_MAPS[area.name],
  info: SUBURB_REGIONS.find((r) => r.region.startsWith(area.name)),
}));

// True for the picked pin and any label it would cover.
const besides = (a, b) => Math.abs(a.y - b.y) < 30 && Math.abs(a.x - b.x) < 60;

const PinLabel = ({ pin, on }) => {
  const left = pin.side === 'left';
  const [dx, dy] = (!on && pin.nudge) || [0, 0];
  return (
    <text
      x={pin.x + (left ? -16 : 16) + dx}
      y={pin.y + 7 + dy}
      textAnchor={left ? 'end' : 'start'}
      fontSize={on ? 26 : 20}
      fontWeight={600}
      fill={on ? '#fdba74' : '#f4f1ec'}
      stroke="#16181b"
      strokeOpacity={0.85}
      strokeWidth={5}
      strokeLinejoin="round"
      paintOrder="stroke"
      className={on ? 'text-[32px] md:text-[26px]' : 'hidden md:block'}
    >
      {pin.name}
    </text>
  );
};

const RegionMap = ({ area, map, info, linkToArea, suburb = null }) => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(suburb);
  const active = hovered || selected;
  const activePin = map.pins.find((p) => p.name === active);
  const hover = (name) => ({
    onMouseEnter: () => setHovered(name),
    onMouseLeave: () => setHovered(null),
  });
  const focus = (name) => ({
    onFocus: () => setHovered(name),
    onBlur: () => setHovered(null),
  });
  // Suburbs with their own page open it; the rest are just marked on the map.
  const pick = (name) => {
    const path = suburbPath(name);
    if (path) navigate(path);
    else setSelected(name);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <div className="self-start">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10">
          <img
            src={publicAsset(map.image)}
            alt={`Map of ${info.region} showing the area we clean`}
            width="1000"
            height="800"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Skipped by keyboard and screen readers: the list beside the map has the same suburbs. */}
          <svg viewBox="0 0 1000 800" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d={map.outline} fill={ORANGE} fillOpacity={0.13} stroke={ORANGE} strokeWidth={3.5} strokeLinejoin="round" />
            {map.places.map(([name, x, y]) => (
              <text key={name} x={x} y={y} textAnchor="middle" fontSize={17} fontStyle="italic" fill="#8fa3b0" className="hidden md:block">
                {name}
              </text>
            ))}
            {map.pins.map((p) => (
              <g key={p.name} className="cursor-pointer" onClick={() => pick(p.name)} {...hover(p.name)}>
                <circle cx={p.x} cy={p.y} r={p.quiet ? 11 : 22} fill="transparent" />
                <circle cx={p.x} cy={p.y} r={active === p.name ? 12 : p.quiet ? 5 : 7} fill={ORANGE} stroke="#16181b" strokeWidth={2.5} />
                {!p.quiet && <g opacity={activePin && besides(p, activePin) ? 0 : 1}><PinLabel pin={p} /></g>}
              </g>
            ))}
            {activePin && (
              <g className="pointer-events-none">
                <circle cx={activePin.x} cy={activePin.y} r={12} fill={ORANGE} stroke="#16181b" strokeWidth={3} />
                <PinLabel pin={activePin} on />
              </g>
            )}
          </svg>
        </div>
        <p className="mt-3 text-xs text-neutral-400">
          Map data ©{' '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
            OpenStreetMap contributors
          </a>
        </p>
      </div>

      <div className="flex flex-col">
        <h3 className="text-2xl font-bold text-white">{info.region}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">{info.shortDesc}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-6">
          {map.pins.map((p) => {
            const path = suburbPath(p.name);
            const look = `flex w-full min-h-10 items-center py-1.5 text-left lg:min-h-8 lg:py-1 text-sm transition-colors hover:text-accent-light ${
              active === p.name ? 'text-accent-light' : 'text-neutral-200'
            }`;
            return (
              <li key={p.name} {...hover(p.name)}>
                {path
                  ? <Link to={path} {...focus(p.name)} className={`${look} font-semibold underline decoration-accent underline-offset-4`}>{p.name}</Link>
                  : <button type="button" aria-pressed={selected === p.name} onClick={() => pick(p.name)} {...focus(p.name)} className={look}>{p.name}</button>}
              </li>
            );
          })}
        </ul>
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="mb-4 text-sm text-neutral-300" aria-live="polite">
            {selected ? `Yes, we clean in ${selected}.` : `${info.suburbsCount} covered. Pick an underlined suburb to see its page.`}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={ESTIMATE_PATH} className="btn-primary">Get an Instant Estimate</Link>
            {linkToArea && (
              <Link to={area.path} className="text-sm font-semibold text-accent-light underline-offset-4 hover:underline">
                Bond cleaning {area.name} →
              </Link>
            )}
          </div>
          <p className="mt-4 text-sm text-neutral-300">
            Or call us directly:{' '}
            <a href={BRAND.phoneHref.primary} className="inline-block py-1 font-bold text-white underline underline-offset-4">{BRAND.phone.primary}</a>
          </p>
        </div>
      </div>
    </div>
  );
};

/** Suburb map. Shows one region when `region` is set (with `suburb` marked), otherwise all three with tabs. */
const ServiceAreaMap = ({ region, suburb }) => {
  const [open, setOpen] = useState(regions[0].area.name);
  const single = regions.find((r) => r.area.name === region);

  if (single) {
    return (
      <div className="rounded-3xl bg-[#1b1d21] p-5 sm:p-8 lg:p-10">
        <RegionMap key={suburb} {...single} suburb={suburb} />
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-[#1b1d21] p-5 text-left shadow-card-lg sm:p-8 lg:p-10">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Choose a region">
        {regions.map(({ area, info }) => (
          <button
            key={area.name}
            type="button"
            aria-pressed={open === area.name}
            onClick={() => setOpen(area.name)}
            className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
              open === area.name ? 'bg-accent text-neutral-900' : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            {info.region}
          </button>
        ))}
      </div>
      {/* All regions stay in the page so search engines can read every suburb. */}
      {regions.map((r) => (
        <div key={r.area.name} hidden={open !== r.area.name}>
          <RegionMap {...r} linkToArea />
        </div>
      ))}
    </div>
  );
};

export default ServiceAreaMap;
