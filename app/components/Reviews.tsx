'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { MapPin, Quote, ShieldCheck, Star } from 'lucide-react';

type Review = {
  id: number;
  name: string;
  initials: string;
  bezirk: string;
  rating: number;
  date: string;
  text: string;
};

const reviews: Review[] = [
  {
    id: 1,
    name: 'Architektur-Büro Henkel',
    initials: 'AH',
    bezirk: 'Mitte',
    rating: 5,
    date: 'vor 2 Wochen',
    text: 'Wir lassen seit drei Jahren alle Empfangstresen und Sitzbänke in unseren Projekten von Holzwerk Berlin bauen. Termine immer eingehalten, CAD-Daten kommen direkt zurück, Endprodukt steht. Echte Partnerschaft.',
  },
  {
    id: 2,
    name: 'Marlene S.',
    initials: 'MS',
    bezirk: 'Kreuzberg',
    rating: 5,
    date: 'vor 4 Wochen',
    text: 'Ankleide unterm Schrägdach, 3,2 m hoch — was andere als „nicht lösbar" abgewunken haben, war für Lukas eine Detailfrage. Esche-Furnier, Push-to-open, perfekte Passung. Festpreis hat exakt gestimmt.',
  },
  {
    id: 3,
    name: 'Familie Yildirim',
    initials: 'YF',
    bezirk: 'Friedrichshain',
    rating: 5,
    date: 'vor 6 Wochen',
    text: 'Esstisch für 8 in Massiveiche — das gute Stück soll vererbt werden. Beratung war ehrlich (auch wo wir sparen können), Kanten butterweich, Oberfläche traumhaft. Wir kommen für die Bank wieder.',
  },
  {
    id: 4,
    name: 'GbR Lichtwerk',
    initials: 'GL',
    bezirk: 'Kreuzberg',
    rating: 5,
    date: 'vor 2 Monaten',
    text: 'Café-Theke 4,8 m mit Espresso-Modul-Aussparung — vom Aufmaß bis Inbetriebnahme 6 Werktage. Lärchen-Front mit Wachs-Öl ist genau die Patina, die wir wollten. Sehr zu empfehlen für Gewerbeprojekte.',
  },
  {
    id: 5,
    name: 'Dr. Helene W.',
    initials: 'HW',
    bezirk: 'Charlottenburg',
    rating: 5,
    date: 'vor 3 Monaten',
    text: 'Innentüren im Altbau — Originalmaß ist nirgendwo gleich, jede Tür war Maßanfertigung. Stilfräsung passend zum 1908er Bestand. Lieferung pünktlich, Montage in einem Tag. Wahnsinns-Handwerk.',
  },
];

function StarRow({ count, size = 'sm' }: { count: number; size?: 'sm' | 'lg' }) {
  const dimension = size === 'lg' ? 'h-6 w-6' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} von 5 Sternen`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${dimension} ${i < count ? 'fill-amber-700 text-amber-700' : 'fill-stone-200 text-stone-200'}`}
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const reduce = useReducedMotion();

  const headlineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const scoreVariants: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.92 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: reduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 180, damping: 18 },
    },
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.05,
      },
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
      id="bewertungen"
      aria-label="Kundenbewertungen"
      className="relative w-full bg-white py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-10 lg:mb-14"
        >
          <motion.p
            variants={headlineVariants}
            className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-800"
          >
            Stimmen
          </motion.p>
          <motion.h2
            variants={headlineVariants}
            className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Was Kunden{' '}
            <span className="italic font-normal text-amber-800">sagen.</span>
          </motion.h2>
          <motion.p
            variants={headlineVariants}
            className="mt-3 text-base text-stone-600 sm:text-lg"
          >
            Privatkunden und Berliner Architekturbüros
          </motion.p>
        </motion.header>

        <motion.div
          variants={scoreVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12 flex flex-col items-center gap-6 rounded-2xl bg-gradient-to-br from-amber-800/[0.03] to-stone-50 p-8 shadow-md ring-1 ring-stone-900/5 sm:p-10 lg:mb-14 lg:flex-row lg:justify-between lg:gap-10"
        >
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <div className="flex items-baseline gap-3">
              <span className="text-6xl font-bold leading-none text-stone-900 tabular-nums sm:text-7xl">
                4.9
              </span>
              <span className="text-2xl font-medium text-stone-400">/ 5</span>
            </div>
            <StarRow count={5} size="lg" />
            <p className="text-sm text-stone-600 sm:text-base">
              aus <span className="font-semibold text-stone-900 tabular-nums">73</span>{' '}
              Google-Bewertungen
            </p>
          </div>

          <div
            aria-label="Verifiziert durch Google"
            className="flex items-center gap-3 rounded-full border border-stone-200 bg-white px-5 py-3 shadow-sm"
          >
            <ShieldCheck
              className="h-5 w-5 text-stone-700"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold text-stone-900 sm:text-base">
              Verified by Google
            </span>
          </div>
        </motion.div>

        <motion.ul
          role="list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6"
        >
          {reviews.map((review, index) => (
            <motion.li
              key={review.id}
              variants={cardVariants}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -4,
                      boxShadow: '0 18px 40px -12px rgba(120, 53, 15, 0.18)',
                      transition: { type: 'spring', stiffness: 320, damping: 22 },
                    }
              }
              className={`relative flex flex-col rounded-2xl border border-stone-200 bg-stone-50 p-6 lg:col-span-2 ${
                index === 3 ? 'lg:col-start-2' : ''
              }`}
            >
              <Quote
                className="absolute right-5 top-5 h-7 w-7 text-amber-900/15"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-800 text-sm font-bold text-white"
                  >
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-stone-900">{review.name}</p>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-stone-500">
                      <MapPin className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                      {review.bezirk}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-stone-500">{review.date}</span>
              </div>

              <div className="mt-4">
                <StarRow count={review.rating} />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
                {review.text}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-10 text-center">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-700 underline underline-offset-4 transition-colors hover:text-amber-900 sm:text-base"
          >
            Alle Bewertungen auf Google ansehen
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
