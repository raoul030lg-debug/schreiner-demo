'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

type Kategorie =
  | 'Einbauschrank'
  | 'Tisch'
  | 'Innenausbau'
  | 'Tür'
  | 'Tresen';

type Project = {
  id: number;
  kategorie: Kategorie;
  titel: string;
  bezirk: string;
  dauer: string;
  jahr: string;
  besonderheit: string;
  holz: string;
  swatch: string;
  grain: string;
};

const projects: Project[] = [
  {
    id: 1,
    kategorie: 'Einbauschrank',
    titel: 'Ankleide unterm Dach',
    bezirk: 'Kreuzberg',
    dauer: '5 Werktage',
    jahr: '2026',
    besonderheit: 'Schräg-Einbau in 3,2 m Dachgaube, Esche-Furnier',
    holz: 'Esche',
    swatch: '#E0C396',
    grain: '#A07F4D',
  },
  {
    id: 2,
    kategorie: 'Tisch',
    titel: 'Esstisch für 8',
    bezirk: 'Mitte',
    dauer: '4 Wochen',
    jahr: '2026',
    besonderheit: 'Massiveiche 240×100 cm mit Schweizer Kante',
    holz: 'Eiche',
    swatch: '#A0784A',
    grain: '#704F2A',
  },
  {
    id: 3,
    kategorie: 'Innenausbau',
    titel: 'Wandvertäfelung Studio',
    bezirk: 'Friedrichshain',
    dauer: '8 Werktage',
    jahr: '2025',
    besonderheit: 'Akustik-Lamellenwand 26 m² mit LED-Schattenfuge',
    holz: 'Nuss',
    swatch: '#5C3A21',
    grain: '#3A2515',
  },
  {
    id: 4,
    kategorie: 'Tresen',
    titel: 'Café-Theke Markthalle',
    bezirk: 'Kreuzberg',
    dauer: '6 Werktage',
    jahr: '2025',
    besonderheit: 'L-Form 4,8 m mit eingebautem Espresso-Modul',
    holz: 'Lärche',
    swatch: '#C68E5A',
    grain: '#8B5A2B',
  },
  {
    id: 5,
    kategorie: 'Tür',
    titel: 'Altbau-Innentüren',
    bezirk: 'Charlottenburg',
    dauer: '3 Wochen',
    jahr: '2025',
    besonderheit: '5 Türen mit Stilfräsung, Originalmaß-Anpassung',
    holz: 'Kirsche',
    swatch: '#8E4E2C',
    grain: '#5C3018',
  },
  {
    id: 6,
    kategorie: 'Einbauschrank',
    titel: 'Garderobe mit Sitzbank',
    bezirk: 'Prenzlauer Berg',
    dauer: '7 Werktage',
    jahr: '2025',
    besonderheit: 'Push-to-open, integrierte Beleuchtung, Buchen-Fronten',
    holz: 'Buche',
    swatch: '#D4A77B',
    grain: '#A77846',
  },
  {
    id: 7,
    kategorie: 'Tisch',
    titel: 'Schreibtisch für Architektin',
    bezirk: 'Schöneberg',
    dauer: '3 Wochen',
    jahr: '2025',
    besonderheit: 'Höhenverstellbar elektrisch, Walnuss-Platte 200×90',
    holz: 'Nuss',
    swatch: '#5C3A21',
    grain: '#3A2515',
  },
  {
    id: 8,
    kategorie: 'Innenausbau',
    titel: 'Loft-Mezzanine Treppe',
    bezirk: 'Neukölln',
    dauer: '12 Werktage',
    jahr: '2024',
    besonderheit: 'Faltwerktreppe Eiche massiv mit Stahlwange',
    holz: 'Eiche',
    swatch: '#A0784A',
    grain: '#704F2A',
  },
];

type FilterValue = 'Alle' | Kategorie;
const filters: FilterValue[] = ['Alle', 'Einbauschrank', 'Tisch', 'Innenausbau', 'Tür', 'Tresen'];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      card.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className="gallery-card group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-amber-900/15"
      style={{ '--card-delay': `${index * 80}ms` } as React.CSSProperties}
    >
      <div
        aria-hidden="true"
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ backgroundColor: project.swatch }}
      >
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, ${project.grain} 0px, ${project.grain} 1px, transparent 1px, transparent 6px), repeating-linear-gradient(90deg, ${project.grain}55 0px, ${project.grain}55 3px, transparent 3px, transparent 13px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 z-20 rounded-full bg-stone-900/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          {project.kategorie}
        </div>
        <div className="font-mono-meta absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-700">
          {project.holz}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-lg font-semibold text-stone-900 sm:text-xl">
          {project.titel}
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-800/[0.08] px-3 py-1 text-xs font-medium text-amber-900">
            <MapPin className="h-3 w-3" strokeWidth={2} />
            {project.bezirk}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700 tabular-nums">
            <Clock className="h-3 w-3" strokeWidth={2} />
            {project.dauer}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700 tabular-nums">
            <Calendar className="h-3 w-3" strokeWidth={2} />
            {project.jahr}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">
          {project.besonderheit}
        </p>
      </div>
    </article>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<FilterValue>('Alle');

  const filtered = useMemo(
    () => (active === 'Alle' ? projects : projects.filter((p) => p.kategorie === active)),
    [active],
  );

  return (
    <section
      id="referenzen"
      aria-label="Referenzen und Projekte"
      className="relative w-full bg-stone-100 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <header className="mb-10 lg:mb-14">
          <p className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-800">
            Referenzen
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Was wir{' '}
            <span className="italic font-normal text-amber-800">gebaut</span> haben.
          </h2>
          <p className="mt-3 text-base text-stone-600 sm:text-lg">
            Acht Stücke aus den letzten zwei Jahren — alle Berlin
          </p>
        </header>

        <div
          role="tablist"
          aria-label="Projekte filtern"
          className="mb-10 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        >
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(f)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-amber-800 text-white shadow-md'
                    : 'border border-stone-300 bg-white text-stone-700 hover:border-amber-800 hover:text-amber-900'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
