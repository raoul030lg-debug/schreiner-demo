'use client';

import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type Faq = {
  id: number;
  question: string;
  answer: string;
};

const faqs: Faq[] = [
  {
    id: 1,
    question: 'Wie lange dauert ein Auftrag von Anfrage bis Lieferung?',
    answer:
      'Standard-Möbel (Tisch, Türen, Einbauschrank) liefern wir in 4–6 Wochen. Großprojekte wie Innenausbau oder Treppen brauchen 8–12 Wochen. Nach der Anfrage kommen wir in 1–2 Wochen für das Aufmaß vor Ort, dann zeichnen wir 5–7 Werktage CAD, dann startet die Werkstatt.',
  },
  {
    id: 2,
    question: 'Bekomme ich vorher eine Zeichnung zu sehen?',
    answer:
      'Ja, immer. Vor jedem Werkstattstart bekommen Sie eine Werkzeichnung als PDF mit allen Maßen, Materialien, Beschlägen und Oberflächenbehandlung. Erst nach Ihrer schriftlichen Freigabe bestellen wir Holz und beginnen den Bau. Änderungen vorher kosten nichts.',
  },
  {
    id: 3,
    question: 'Was kostet das Aufmaß und die Beratung vor Ort?',
    answer:
      'Innerhalb des S-Bahn-Rings kostenlos. Wir kommen, messen, beraten zu Holzart und Konstruktion, und lassen Ihnen 5–7 Werktage später ein schriftliches Festpreisangebot zukommen. Das Angebot ist 30 Tage gültig, ohne Verpflichtung.',
  },
  {
    id: 4,
    question: 'Welche Garantie gibt es auf Möbel und Einbauten?',
    answer:
      'Bis zu 5 Jahre BGB-Gewährleistung schriftlich auf alle Schreinerarbeiten. Bei Beschlägen gilt die Herstellergarantie (Blum, Hettich meist 25 Jahre). Sollte etwas verziehen oder eine Verbindung nachgeben, kommen wir vorbei und richten kostenlos nach.',
  },
  {
    id: 5,
    question: 'Arbeiten Sie auch für Architekturbüros und Gewerbe?',
    answer:
      'Ja, etwa 40% unserer Aufträge sind B2B — Architekten, Gastronomie, Praxen, Büros. Wir lesen DWG / Vectorworks-Pläne, liefern direkte CAD-Antworten und können nach Architekten-Detail bauen. Eigenes Aufmaßteam, eigene Lieferung, eigene Montage.',
  },
  {
    id: 6,
    question: 'Liefern Sie auch außerhalb Berlins?',
    answer:
      'Innerhalb Berlins ist die Lieferung im Festpreis enthalten. Brandenburg und Umland ab 30 km Anfahrt mit Aufschlag (ab 280 €), den wir vorher schriftlich abstimmen. Für besondere Projekte (Hotels, Restaurants) liefern wir auch deutschlandweit, das klären wir individuell.',
  },
];

const WHATSAPP_HREF =
  'https://wa.me/4917088112233?text=Hallo%2C%20ich%20habe%20noch%20eine%20Frage%20zu%20einem%20M%C3%B6belprojekt.';

export default function FAQ() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<Set<number>>(new Set());

  function toggle(id: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="faq"
      aria-label="Häufige Fragen"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-10 lg:mb-14"
        >
          <motion.p
            variants={headerVariants}
            className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-800"
          >
            Häufige Fragen
          </motion.p>
          <motion.h2
            variants={headerVariants}
            className="text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl lg:text-5xl"
          >
            Bevor Sie{' '}
            <span className="italic font-normal text-amber-800">anfragen.</span>
          </motion.h2>
          <motion.p
            variants={headerVariants}
            className="mt-3 text-base text-stone-600 sm:text-lg"
          >
            Antworten zu Ablauf, Preis und Lieferzeit
          </motion.p>
        </motion.header>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-900/5"
        >
          {faqs.map((faq, index) => {
            const isOpen = open.has(faq.id);
            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                className={index < faqs.length - 1 ? 'border-b border-stone-200' : ''}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-trigger-${faq.id}`}
                    className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700/40 sm:px-7 sm:py-6"
                  >
                    <span className="text-base font-semibold text-stone-900 sm:text-lg">
                      {faq.question}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 300, damping: 22 }
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-800/[0.08] text-amber-800 transition-colors group-hover:bg-amber-800/[0.14]"
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={
                        reduce ? { height: 'auto', opacity: 1 } : { height: 'auto', opacity: 1 }
                      }
                      exit={reduce ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              height: { duration: 0.3, ease: 'easeOut' },
                              opacity: { duration: 0.2, ease: 'easeOut' },
                            }
                      }
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 text-sm leading-relaxed text-stone-700 sm:px-7 sm:pb-7 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-sm text-stone-600 sm:text-base">
          Andere Frage?{' '}
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-800 underline underline-offset-4 transition-colors hover:text-amber-900"
          >
            Schreiben Sie uns auf WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}
