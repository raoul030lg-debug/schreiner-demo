'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  Armchair,
  DoorOpen,
  Hammer,
  LayoutPanelTop,
  Sofa,
  Table2,
  type LucideIcon,
} from 'lucide-react';

type Service = {
  icon: LucideIcon;
  headline: string;
  beschreibung: string;
  preis: string;
  isAccent?: boolean;
};

const services: Service[] = [
  {
    icon: LayoutPanelTop,
    headline: 'Einbauschränke',
    beschreibung: 'Ankleide, Garderobe, Wandregal — millimetergenau in jede Nische.',
    preis: 'ab 480 €/lfm',
  },
  {
    icon: Table2,
    headline: 'Tische & Tafeln',
    beschreibung: 'Esstisch, Schreibtisch, Konferenz — Massivholz mit Maßanfertigung.',
    preis: 'ab 1.450 €',
  },
  {
    icon: DoorOpen,
    headline: 'Türen & Zargen',
    beschreibung: 'Innentüren in Furnier oder Massivholz, inkl. Beschlag und Montage.',
    preis: 'ab 890 €/Tür',
  },
  {
    icon: Sofa,
    headline: 'Innenausbau',
    beschreibung: 'Wandvertäfelung, Treppen, Empfangstresen — Konzept bis Montage.',
    preis: 'auf Anfrage',
    isAccent: true,
  },
  {
    icon: Armchair,
    headline: 'Polstermöbel-Korpus',
    beschreibung: 'Holz-Korpus für Sofas und Sessel, Polsterung von Partner-Sattler.',
    preis: 'ab 1.200 €',
  },
  {
    icon: Hammer,
    headline: 'Reparatur & Aufarbeitung',
    beschreibung: 'Antikmöbel, Vintage-Stücke, geerbte Tische — wieder benutzbar.',
    preis: 'ab 95 €/h',
  },
];

export default function Services() {
  const reduce = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const headlineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const sublineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2, ease: 'easeOut' },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.55, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="leistungen"
      aria-label="Leistungen"
      className="relative w-full bg-white py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 lg:mb-14"
        >
          <motion.p
            variants={sublineVariants}
            className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-800"
          >
            Was wir bauen
          </motion.p>
          <motion.h2
            variants={headlineVariants}
            className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Leistungen{' '}
            <span className="italic font-normal text-amber-800">aus einer Hand.</span>
          </motion.h2>
          <motion.p
            variants={sublineVariants}
            className="mt-4 max-w-2xl text-base text-stone-600 sm:text-lg"
          >
            Von der Skizze über CAD-Zeichnung und Werkstatt bis zur Montage vor Ort —
            kein Subunternehmer, eine Werkstatt.
          </motion.p>
        </motion.header>

        <motion.ul
          role="list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isAccent = service.isAccent;
            const iconWrap = isAccent
              ? 'bg-amber-800 text-white'
              : 'bg-amber-800/[0.08] text-amber-800 group-hover:bg-amber-800/[0.14]';
            const pricePill = isAccent
              ? 'bg-amber-800 text-white'
              : 'bg-emerald-700/[0.08] text-emerald-800';

            return (
              <motion.li
                key={service.headline}
                variants={cardVariants}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -4,
                        boxShadow: '0 20px 40px -12px rgba(120, 53, 15, 0.18)',
                        transition: { type: 'spring', stiffness: 320, damping: 22 },
                      }
                }
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="group relative flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-300 ${iconWrap}`}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </div>

                <h3 className="text-xl font-semibold leading-snug text-stone-900 sm:text-2xl">
                  {service.headline}
                </h3>

                <p className="mt-2 min-h-[3rem] text-base leading-relaxed text-stone-600">
                  {service.beschreibung}
                </p>

                <div className="mt-6 flex items-center">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold tabular-nums ${pricePill}`}
                  >
                    {service.preis}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
