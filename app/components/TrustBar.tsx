'use client';

import { useEffect, useRef } from 'react';
import { Award, FileText, Leaf, Star, Wrench } from 'lucide-react';

type TrustItem = {
  icon: typeof Award;
  headline: string;
  subline: string;
  accent: 'amber' | 'emerald';
};

const items: TrustItem[] = [
  { icon: Award, headline: 'Tischler-Innung', subline: 'Mitgliedsbetrieb Berlin', accent: 'amber' },
  { icon: Wrench, headline: 'Meisterbetrieb', subline: 'gegründet 2007', accent: 'amber' },
  { icon: FileText, headline: 'Festpreis schriftlich', subline: 'inkl. Lieferung & Montage', accent: 'amber' },
  { icon: Leaf, headline: 'FSC / PEFC Holz', subline: 'aus europäischer Forst', accent: 'amber' },
  { icon: Star, headline: '4.9 / 5', subline: 'aus 73 Google-Bewertungen', accent: 'emerald' },
];

export default function TrustBar() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      section.querySelectorAll<HTMLElement>('.trust-card').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>('.trust-card')
              .forEach((el) => el.classList.add('is-visible'));
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="trust"
      aria-label="Vertrauenssignale"
      className="relative w-full bg-white py-10 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5 lg:gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            const isEmerald = item.accent === 'emerald';
            const iconWrapClass = isEmerald
              ? 'bg-emerald-600/[0.10] text-emerald-700'
              : 'bg-amber-800/[0.08] text-amber-800';

            return (
              <li
                key={item.headline}
                className="trust-card group relative flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-stone-900/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:ring-amber-900/15 sm:p-8 lg:items-start lg:text-left"
                style={{ '--trust-delay': `${index * 100}ms` } as React.CSSProperties}
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${iconWrapClass}`}
                  aria-hidden="true"
                >
                  <Icon
                    className="h-6 w-6"
                    strokeWidth={1.75}
                    {...(isEmerald ? { fill: 'currentColor' } : {})}
                  />
                </div>
                <h3 className="text-base font-semibold leading-snug text-stone-900 sm:text-lg">
                  {item.headline}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{item.subline}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
