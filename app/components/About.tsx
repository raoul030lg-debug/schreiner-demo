'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  Compass,
  Hammer,
  Ruler,
  type LucideIcon,
} from 'lucide-react';

const story = [
  'Ich bin in Berlin geboren und habe die Schreinerlehre 2003 in einer Familienwerkstatt in Schöneberg angefangen — Ofentüren reparieren, Tische schleifen, Kanten brechen.',
  'Nach Geselle, Wanderjahren in Süddeutschland und Meisterprüfung 2007 habe ich Holzwerk Berlin in Kreuzberg gegründet. Aus der 60-m²-Werkstatt sind heute 180 m² geworden, plus CNC-Fräse und Furnierpresse.',
  'Was wir versprechen: Festpreis nach CAD-Zeichnung, Lieferung in 4–6 Wochen, Montage durch das eigene Team. Keine Subunternehmer, keine versteckten Kosten.',
  'Wir sind Mitglied der Berliner Tischler-Innung und arbeiten mit FSC- und PEFC-zertifiziertem Holz. Beratung vor Ort ist kostenlos — auch dann, wenn das Projekt am Ende doch nicht zustande kommt.',
];

type Trait = {
  icon: LucideIcon;
  phrase: string;
  detail: string;
};

const traits: Trait[] = [
  {
    icon: Ruler,
    phrase: '„Auf den halben Millimeter"',
    detail: 'Aufmaß per Lasermessgerät, Werkstückprüfung vor Auslieferung.',
  },
  {
    icon: Compass,
    phrase: '„Erst zeichnen, dann sägen"',
    detail: 'CAD-Plan zur Freigabe — kein Holz wird ohne Ihre Unterschrift bestellt.',
  },
  {
    icon: Hammer,
    phrase: '„Eine Werkstatt, ein Versprechen"',
    detail: 'Vom Aufmaß bis Montage alles aus unserem Team. Keine Subunternehmer.',
  },
];

export default function About() {
  const reduce = useReducedMotion();

  const headlineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const photoVariants: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: reduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 110, damping: 18, mass: 0.9 },
    },
  };

  const textColumnVariants: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: reduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 110, damping: 18, mass: 0.9, delay: 0.2 },
    },
  };

  const traitsContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const traitItemVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="ueber-uns"
      aria-label="Über uns"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <motion.h2
          variants={headlineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-10 text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:mb-14 lg:text-5xl"
        >
          Wer am{' '}
          <span className="italic font-normal text-amber-800">Hobel</span> steht.
        </motion.h2>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-16">
          <motion.figure
            variants={photoVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto w-full max-w-sm lg:col-span-2 lg:mx-0 lg:max-w-none"
          >
            <div
              className="wood-grain relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg ring-1 ring-stone-900/5"
              style={{ backgroundColor: '#A0784A' }}
            >
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #704F2A 0px, #704F2A 1px, transparent 1px, transparent 6px), repeating-linear-gradient(90deg, #704F2A55 0px, #704F2A55 3px, transparent 3px, transparent 13px)',
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="flex h-[200px] w-[200px] items-center justify-center rounded-full bg-stone-900 shadow-xl ring-4 ring-white/40">
                  <span className="text-5xl font-bold tracking-wide text-white">LH</span>
                </div>
                <span className="font-mono-meta text-xs font-medium uppercase tracking-wider text-white/80">
                  Foto wird nachgereicht
                </span>
              </div>
            </div>
          </motion.figure>

          <motion.div
            variants={textColumnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-3"
          >
            <header className="mb-6">
              <h3 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                Lukas Holzbauer
              </h3>
              <p className="mt-1 text-base font-medium text-amber-800">
                Tischlermeister · Inhaber
              </p>
            </header>

            <div className="space-y-4">
              {story.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-stone-700 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <hr className="my-8 border-stone-200" />

            <motion.ul
              role="list"
              variants={traitsContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-4"
            >
              {traits.map((trait) => {
                const Icon = trait.icon;
                return (
                  <motion.li
                    key={trait.phrase}
                    variants={traitItemVariants}
                    className="flex items-start gap-4"
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-800/[0.08] text-amber-800"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-semibold text-stone-900">{trait.phrase}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-stone-600">
                        {trait.detail}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
