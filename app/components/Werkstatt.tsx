'use client';

import dynamic from 'next/dynamic';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Hammer, Ruler, TreePine, Wrench } from 'lucide-react';

const WerkstattCanvas = dynamic(() => import('./WerkstattCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-amber-900/5">
      <span className="font-mono-meta text-xs uppercase tracking-wider text-amber-900/60">
        Werkstatt lädt …
      </span>
    </div>
  ),
});

const stats = [
  { icon: Ruler, label: 'mm Toleranz', value: '0,5' },
  { icon: TreePine, label: 'Holzarten lagernd', value: '12' },
  { icon: Hammer, label: 'm² Werkstatt', value: '180' },
  { icon: Wrench, label: 'CNC + Handwerk', value: 'CNC' },
];

export default function Werkstatt() {
  const reduce = useReducedMotion();

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="werkstatt"
      aria-label="Unsere Werkstatt"
      className="relative w-full overflow-hidden bg-stone-900 py-16 text-stone-100 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at top right, rgba(180, 83, 9, 0.5), transparent 60%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="font-mono-meta mb-4 text-xs font-semibold uppercase tracking-wider text-amber-400">
            Aus der Werkstatt
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
            Wo aus Holz{' '}
            <span className="italic font-normal text-amber-300">Möbel</span>{' '}
            werden.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-300 sm:text-lg">
            180 m² Hallenfläche in der Mariannenstraße — CNC-Fräse,
            Plattensäge, Furnierpresse. Wir verbinden Maschinen-Präzision mit
            Handarbeit am letzten Schliff.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <li
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <Icon
                    className="h-5 w-5 text-amber-400"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-stone-400">
                    {stat.label}
                  </p>
                </li>
              );
            })}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative aspect-square w-full overflow-hidden rounded-3xl bg-gradient-to-br from-amber-900/30 via-stone-800 to-stone-900 shadow-2xl ring-1 ring-white/10"
        >
          <WerkstattCanvas />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-stone-900/80 to-transparent"
          />
          <p className="font-mono-meta absolute bottom-4 left-5 text-xs uppercase tracking-wider text-stone-400">
            3D · Eichenholz · Drehbar mit der Maus
          </p>
        </motion.div>
      </div>
    </section>
  );
}
