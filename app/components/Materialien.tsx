'use client';

import { useEffect, useRef } from 'react';

type Holz = {
  name: string;
  latein: string;
  herkunft: string;
  haerte: string;
  farbe: string;
  einsatz: string;
  preisRel: string;
  swatch: string;
  grain: string;
};

const hoelzer: Holz[] = [
  {
    name: 'Eiche',
    latein: 'Quercus robur',
    herkunft: 'Brandenburg, FSC',
    haerte: 'sehr hart',
    farbe: 'goldbraun',
    einsatz: 'Tische, Böden, Treppen',
    preisRel: '€€',
    swatch: '#A0784A',
    grain: '#704F2A',
  },
  {
    name: 'Buche',
    latein: 'Fagus sylvatica',
    herkunft: 'Thüringen, PEFC',
    haerte: 'hart',
    farbe: 'rosa-beige',
    einsatz: 'Korpusmöbel, Stühle',
    preisRel: '€',
    swatch: '#D4A77B',
    grain: '#A77846',
  },
  {
    name: 'Nuss (Walnuss)',
    latein: 'Juglans regia',
    herkunft: 'Europa',
    haerte: 'mittel',
    farbe: 'dunkelbraun',
    einsatz: 'Furniere, Designmöbel',
    preisRel: '€€€',
    swatch: '#5C3A21',
    grain: '#3A2515',
  },
  {
    name: 'Kirsche',
    latein: 'Prunus avium',
    herkunft: 'Süddeutschland',
    haerte: 'mittel',
    farbe: 'rotbraun, dunkelt nach',
    einsatz: 'Wohnzimmer, Vitrinen',
    preisRel: '€€€',
    swatch: '#8E4E2C',
    grain: '#5C3018',
  },
  {
    name: 'Esche',
    latein: 'Fraxinus excelsior',
    herkunft: 'Norddeutschland',
    haerte: 'hart',
    farbe: 'hellgelb mit Maserung',
    einsatz: 'Sitzmöbel, Werkzeuge',
    preisRel: '€€',
    swatch: '#E0C396',
    grain: '#A07F4D',
  },
  {
    name: 'Lärche',
    latein: 'Larix decidua',
    herkunft: 'Alpen, FSC',
    haerte: 'mittel (für Nadel)',
    farbe: 'rötlich-warm',
    einsatz: 'Außenmöbel, Fassaden',
    preisRel: '€€',
    swatch: '#C68E5A',
    grain: '#8B5A2B',
  },
];

export default function Materialien() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      section
        .querySelectorAll<HTMLElement>('.material-card')
        .forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>('.material-card')
              .forEach((el) => el.classList.add('is-visible'));
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="materialien"
      aria-label="Unsere Holzarten"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <header className="mb-10 max-w-3xl lg:mb-14">
          <p className="font-mono-meta mb-4 text-xs font-semibold uppercase tracking-wider text-amber-800">
            Materialien · Bibliothek
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Sechs Hölzer, dauerhaft auf Lager.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
            Wir arbeiten ausschließlich mit zertifiziertem Massivholz aus
            europäischer Forstwirtschaft. Alle Hölzer sind kammergetrocknet
            (8–10 % Restfeuchte) und wohnklimatisch ruhig.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hoelzer.map((h, i) => (
            <li
              key={h.name}
              className="material-card group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ '--mat-delay': `${i * 80}ms` } as React.CSSProperties}
            >
              <div
                aria-hidden="true"
                className="relative h-32 w-full overflow-hidden"
                style={{ backgroundColor: h.swatch }}
              >
                {/* Faux wood grain via overlapping radial-gradients */}
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage: `repeating-linear-gradient(90deg, ${h.grain} 0px, ${h.grain} 1px, transparent 1px, transparent 5px), repeating-linear-gradient(90deg, ${h.grain}33 0px, ${h.grain}33 3px, transparent 3px, transparent 11px)`,
                  }}
                />
                <span className="font-mono-meta absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-stone-700 tabular-nums">
                  {h.preisRel}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-semibold text-stone-900 sm:text-2xl">
                    {h.name}
                  </h3>
                  <span className="font-mono-meta text-xs italic text-stone-500">
                    {h.latein}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Herkunft</dt>
                    <dd className="text-right font-medium text-stone-800">
                      {h.herkunft}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Härte</dt>
                    <dd className="text-right font-medium text-stone-800">
                      {h.haerte}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Farbton</dt>
                    <dd className="text-right font-medium text-stone-800">
                      {h.farbe}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-stone-500">Einsatz</dt>
                    <dd className="text-right font-medium text-stone-800">
                      {h.einsatz}
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-stone-600 sm:text-base">
          Andere Hölzer? Wir besorgen Akazie, Ahorn, Olive auf Anfrage.{' '}
          <a
            href="#kontakt"
            className="font-medium text-amber-800 underline underline-offset-4 transition-colors hover:text-amber-900"
          >
            Schreiben Sie uns →
          </a>
        </p>
      </div>
    </section>
  );
}
