'use client';

import { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import {
  DoorOpen,
  LayoutPanelTop,
  MessageCircle,
  Sofa,
  Table2,
  type LucideIcon,
} from 'lucide-react';

type ServiceId = 'schrank' | 'tisch' | 'tuer' | 'innenausbau';
type HolzId = 'buche' | 'eiche' | 'esche' | 'laerche' | 'kirsche' | 'nuss';

type ServiceOption = {
  id: ServiceId;
  label: string;
  icon: LucideIcon;
  unit: string;
  unitLong: string;
  /** Preis-Range pro Einheit in € */
  base: { min: number; max: number };
  range: { min: number; max: number };
  defaultValue: number;
};

const serviceOptions: ServiceOption[] = [
  {
    id: 'schrank',
    label: 'Einbauschrank',
    icon: LayoutPanelTop,
    unit: 'lfm',
    unitLong: 'laufende Meter',
    base: { min: 480, max: 720 },
    range: { min: 1, max: 8 },
    defaultValue: 3,
  },
  {
    id: 'tisch',
    label: 'Tisch',
    icon: Table2,
    unit: 'Personen',
    unitLong: 'Personen am Tisch',
    base: { min: 280, max: 420 },
    range: { min: 4, max: 14 },
    defaultValue: 8,
  },
  {
    id: 'tuer',
    label: 'Innentüren',
    icon: DoorOpen,
    unit: 'Stück',
    unitLong: 'Türen inkl. Zarge',
    base: { min: 890, max: 1450 },
    range: { min: 1, max: 8 },
    defaultValue: 2,
  },
  {
    id: 'innenausbau',
    label: 'Innenausbau',
    icon: Sofa,
    unit: 'm²',
    unitLong: 'Quadratmeter',
    base: { min: 380, max: 680 },
    range: { min: 5, max: 60 },
    defaultValue: 20,
  },
];

const holzOptions: { id: HolzId; label: string; multiplier: number; swatch: string }[] = [
  { id: 'buche', label: 'Buche', multiplier: 1.0, swatch: '#D4A77B' },
  { id: 'eiche', label: 'Eiche', multiplier: 1.25, swatch: '#A0784A' },
  { id: 'esche', label: 'Esche', multiplier: 1.15, swatch: '#E0C396' },
  { id: 'laerche', label: 'Lärche', multiplier: 1.10, swatch: '#C68E5A' },
  { id: 'kirsche', label: 'Kirsche', multiplier: 1.40, swatch: '#8E4E2C' },
  { id: 'nuss', label: 'Nuss', multiplier: 1.55, swatch: '#5C3A21' },
];

const WA_NUMBER = '4917088112233';

const numberFormatter = new Intl.NumberFormat('de-DE');
function formatEur(value: number) {
  return `${numberFormatter.format(Math.round(value / 10) * 10)} €`;
}

export default function Calculator() {
  const reduce = useReducedMotion();
  const [activeService, setActiveService] = useState<ServiceId>('schrank');
  const [holz, setHolz] = useState<HolzId>('eiche');
  const [size, setSize] = useState(3);

  const service = serviceOptions.find((s) => s.id === activeService)!;
  const holzMeta = holzOptions.find((h) => h.id === holz)!;

  function selectService(id: ServiceId) {
    const next = serviceOptions.find((s) => s.id === id)!;
    setActiveService(id);
    setSize(next.defaultValue);
  }

  const price = useMemo(() => {
    const min = service.base.min * size * holzMeta.multiplier;
    const max = service.base.max * size * holzMeta.multiplier;
    return { min, max };
  }, [service, size, holzMeta]);

  const trackFillPct =
    ((size - service.range.min) / (service.range.max - service.range.min)) * 100;

  const waHref = useMemo(() => {
    const text = `Hallo Holzwerk Berlin, ich interessiere mich für ${service.label} (${size} ${service.unit}) in ${holzMeta.label}. Der Online-Rechner zeigt ${formatEur(price.min)} – ${formatEur(price.max)}. Können wir einen Vor-Ort-Termin vereinbaren?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [service, size, holzMeta, price]);

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: reduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 140, damping: 20 },
    },
  };

  const priceKey = `${activeService}-${holz}-${size}`;

  return (
    <section
      id="kostenrechner"
      aria-label="Kostenrechner"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 text-center lg:mb-14"
        >
          <motion.p
            variants={headerVariants}
            className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-800"
          >
            Konfigurator
          </motion.p>
          <motion.h2
            variants={headerVariants}
            className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Was kostet Ihr{' '}
            <span className="italic font-normal text-amber-800">Möbel?</span>
          </motion.h2>
          <motion.p
            variants={headerVariants}
            className="mx-auto mt-4 max-w-2xl text-base text-stone-600 sm:text-lg"
          >
            Erste Orientierung in 30 Sekunden — verbindlicher Festpreis nach
            Vor-Ort-Termin und CAD-Zeichnung.
          </motion.p>
        </motion.header>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-stone-900/5 sm:p-10 md:p-12"
        >
          <fieldset>
            <legend className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-stone-500">
              1. Was möchten Sie?
            </legend>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {serviceOptions.map((opt) => {
                const Icon = opt.icon;
                const isActive = activeService === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    onClick={() => selectService(opt.id)}
                    aria-pressed={isActive}
                    whileTap={reduce ? undefined : { scale: 0.95 }}
                    className={`flex min-h-14 flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-sm font-semibold transition-all duration-200 sm:flex-row sm:gap-2.5 sm:text-base ${
                      isActive
                        ? 'bg-amber-800 text-white shadow-lg shadow-amber-900/20 ring-2 ring-amber-900/30'
                        : 'border border-stone-200 bg-white text-stone-700 hover:border-amber-800 hover:text-amber-900'
                    }`}
                  >
                    <Icon
                      className="h-5 w-5 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-center leading-tight">{opt.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          <hr className="my-8 border-stone-200 sm:my-10" />

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="size-slider"
                className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-stone-500"
              >
                2. Größe ({service.unitLong})
              </label>
              <span className="text-3xl font-bold tabular-nums text-stone-900 sm:text-4xl">
                {size} <span className="text-xl text-stone-500 sm:text-2xl">{service.unit}</span>
              </span>
            </div>

            <input
              id="size-slider"
              type="range"
              min={service.range.min}
              max={service.range.max}
              step={1}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              aria-valuemin={service.range.min}
              aria-valuemax={service.range.max}
              aria-valuenow={size}
              aria-label={`Größe in ${service.unitLong}`}
              className="calc-range mt-5 w-full"
              style={{ '--fill': `${trackFillPct}%` } as React.CSSProperties}
            />

            <div className="mt-2 flex justify-between text-xs font-medium text-stone-500 tabular-nums">
              <span>
                {service.range.min} {service.unit}
              </span>
              <span>
                {service.range.max} {service.unit}
              </span>
            </div>
          </div>

          <hr className="my-8 border-stone-200 sm:my-10" />

          <fieldset>
            <legend className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-stone-500">
              3. Holzart
            </legend>
            <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {holzOptions.map((h) => {
                const isActive = holz === h.id;
                return (
                  <motion.button
                    key={h.id}
                    type="button"
                    onClick={() => setHolz(h.id)}
                    aria-pressed={isActive}
                    whileTap={reduce ? undefined : { scale: 0.95 }}
                    className={`group flex flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all duration-200 ${
                      isActive
                        ? 'border-amber-800 bg-amber-800/[0.06]'
                        : 'border-stone-200 bg-white hover:border-amber-800/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full ring-1 ring-stone-900/10"
                      style={{ backgroundColor: h.swatch }}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-amber-900' : 'text-stone-700'
                      }`}
                    >
                      {h.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          <hr className="my-8 border-stone-200 sm:my-10" />

          <div className="rounded-2xl bg-gradient-to-br from-amber-800/[0.04] to-stone-50 p-6 ring-1 ring-amber-900/10 sm:p-8">
            <p className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-stone-500">
              Preisspanne (geschätzt)
            </p>

            <div className="mt-3 min-h-[3.5rem] sm:min-h-[4.5rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={priceKey}
                  initial={
                    reduce ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={
                    reduce ? { duration: 0 } : { duration: 0.25, ease: 'easeOut' }
                  }
                  className="text-3xl font-bold tabular-nums leading-tight text-stone-900 sm:text-4xl lg:text-5xl"
                >
                  {formatEur(price.min)} <span className="text-stone-400">–</span>{' '}
                  {formatEur(price.max)}
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="mt-2 text-sm text-stone-500">
              Festpreis nach kostenlosem Vor-Ort-Termin und CAD-Zeichnung.
              Inkl. Lieferung und Montage in Berlin.
            </p>

            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={
                reduce
                  ? undefined
                  : { scale: 1.015, transition: { type: 'spring', stiffness: 320, damping: 22 } }
              }
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-amber-800 px-8 text-base font-semibold text-white shadow-lg shadow-amber-900/20 transition-colors hover:bg-amber-900 sm:text-lg"
            >
              <MessageCircle
                className="h-5 w-5"
                strokeWidth={2}
                aria-hidden="true"
              />
              Per WhatsApp Festpreis anfragen
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
