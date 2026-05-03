'use client';

import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';

type ProjektTyp =
  | ''
  | 'Einbauschrank'
  | 'Tisch / Bank'
  | 'Türen'
  | 'Innenausbau / B2B'
  | 'Reparatur / Restaurierung'
  | 'Sonstiges';

type Zeitrahmen = '' | 'So bald wie möglich' | 'In 1–2 Monaten' | 'In 3–6 Monaten' | 'Flexibel';

type FormState = {
  name: string;
  email: string;
  phone: string;
  bezirk: string;
  projektTyp: ProjektTyp;
  zeitrahmen: Zeitrahmen;
  anliegen: string;
  dsgvo: boolean;
};

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'projektTyp' | 'dsgvo', string>>;

const bezirke = [
  'Kreuzberg',
  'Mitte',
  'Friedrichshain',
  'Neukölln',
  'Charlottenburg',
  'Wedding',
  'Pankow',
  'Schöneberg',
  'Steglitz',
  'Lichtenberg',
  'Treptow',
  'Köpenick',
  'Spandau',
  'Brandenburg / Umland',
  'Anderer Bezirk',
];

const projektTypen: Exclude<ProjektTyp, ''>[] = [
  'Einbauschrank',
  'Tisch / Bank',
  'Türen',
  'Innenausbau / B2B',
  'Reparatur / Restaurierung',
  'Sonstiges',
];

const zeitrahmen: Exclude<Zeitrahmen, ''>[] = [
  'So bald wie möglich',
  'In 1–2 Monaten',
  'In 3–6 Monaten',
  'Flexibel',
];

const WHATSAPP_HREF =
  'https://wa.me/4917088112233?text=Hallo%2C%20ich%20interessiere%20mich%20für%20ein%20Möbelprojekt.';

const PHONE_HREF = 'tel:+4930887766554';
const PHONE_LABEL = '030 8877 6655';

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  bezirk: '',
  projektTyp: '',
  zeitrahmen: '',
  anliegen: '',
  dsgvo: false,
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Bitte geben Sie Ihren Namen an.';
  if (!form.email.trim()) errors.email = 'Bitte geben Sie eine E-Mail an.';
  else if (!emailRe.test(form.email.trim())) errors.email = 'Bitte gültige E-Mail-Adresse.';
  if (!form.phone.trim()) errors.phone = 'Bitte geben Sie eine Telefonnummer an.';
  if (!form.projektTyp) errors.projektTyp = 'Bitte wählen Sie eine Projekt-Art.';
  if (!form.dsgvo) errors.dsgvo = 'Bitte stimmen Sie der Datenverarbeitung zu.';
  return errors;
}

export default function ContactForm() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<keyof FormState>>(new Set());

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (touched.has(key)) {
      const nextErrors = validate({ ...form, [key]: value });
      setErrors(nextErrors);
    }
  }

  function markTouched(key: keyof FormState) {
    setTouched((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    setErrors(validate(form));
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched(new Set(['name', 'email', 'phone', 'projektTyp', 'dsgvo']));
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function reset() {
    setForm(initialState);
    setErrors({});
    setTouched(new Set());
    setSubmitted(false);
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="anfrage"
      aria-label="Anfrage senden"
      className="relative w-full bg-stone-900 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 text-center lg:mb-14"
        >
          <motion.p
            variants={headerVariants}
            className="font-mono-meta mb-3 text-xs font-semibold uppercase tracking-wider text-amber-300"
          >
            Anfrage
          </motion.p>
          <motion.h2
            variants={headerVariants}
            className="text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Vom Gedanken zur{' '}
            <span className="italic font-normal text-amber-300">Werkzeichnung.</span>
          </motion.h2>
          <motion.p
            variants={headerVariants}
            className="mx-auto mt-4 max-w-2xl text-base text-stone-300 sm:text-lg"
          >
            Schicken Sie uns Maße, eine Skizze oder einfach Ihre Idee — Sie bekommen in
            5–7 Werktagen ein schriftliches Festpreisangebot mit CAD-Vorschlag.
          </motion.p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <motion.aside
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-5 lg:col-span-2"
          >
            <div className="rounded-3xl bg-amber-800 p-8 text-white shadow-xl sm:p-9">
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm"
              >
                <MessageCircle className="h-7 w-7" strokeWidth={1.75} />
              </div>

              <h3 className="text-xl font-bold leading-tight sm:text-2xl">
                Skizze oder Foto schicken
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-amber-50/90 sm:text-base">
                WhatsApp-Antwort meist in 30 Min. — Mo–Fr 8–17 Uhr. Bilder, Maße oder
                eine Handzeichnung reichen, um zu starten.
              </p>

              <motion.a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={
                  reduce
                    ? undefined
                    : {
                        scale: 1.02,
                        transition: { type: 'spring', stiffness: 320, damping: 22 },
                      }
                }
                whileTap={reduce ? undefined : { scale: 0.97 }}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-amber-900 shadow-lg shadow-amber-900/20 transition-colors hover:bg-amber-50 sm:text-base"
              >
                Per WhatsApp anfragen <span aria-hidden="true">→</span>
              </motion.a>
            </div>

            <div className="rounded-3xl border border-stone-700 bg-stone-800 p-8 text-stone-100 sm:p-9">
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-700"
              >
                <Phone className="h-6 w-6 text-amber-300" strokeWidth={1.75} />
              </div>

              <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
                Lieber persönlich?
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-stone-300 sm:text-base">
                Werkstattbesuch nach Termin in der Mariannenstraße 14, Kreuzberg.
                Aufmaß vor Ort innerhalb des S-Bahn-Rings kostenlos.
              </p>

              <a
                href={PHONE_HREF}
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-stone-600 bg-stone-900/40 px-6 text-sm font-semibold text-white transition-colors hover:border-amber-300 hover:text-amber-200 sm:text-base"
              >
                <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span className="tabular-nums">{PHONE_LABEL}</span>
              </a>
            </div>
          </motion.aside>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-3xl bg-white p-6 shadow-xl sm:p-10 lg:col-span-3"
          >
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="success"
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
                  className="flex flex-col items-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                    <CheckCircle2 className="h-9 w-9" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                    Anfrage angekommen — danke!
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-stone-600 sm:text-lg">
                    Lukas meldet sich binnen 24 Stunden und stimmt einen Aufmaß-Termin
                    ab. CAD-Zeichnung folgt in 5–7 Werktagen.
                  </p>
                  <p className="mt-2 max-w-md text-sm text-stone-500">
                    Bei dringendem Bedarf gerne direkt per WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-6 text-sm font-medium text-stone-700 underline underline-offset-4 transition-colors hover:text-amber-800"
                  >
                    Neue Anfrage stellen
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={onSubmit}
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.35, ease: 'easeOut' }}
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      id="name"
                      label="Ihr Name"
                      required
                      error={errors.name}
                    >
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Max Mustermann"
                        value={form.name}
                        onChange={(e) => setField('name', e.target.value)}
                        onBlur={() => markTouched('name')}
                        aria-required
                        aria-invalid={Boolean(errors.name) || undefined}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={inputClass(Boolean(errors.name))}
                      />
                    </Field>

                    <Field
                      id="email"
                      label="E-Mail"
                      required
                      error={errors.email}
                    >
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="max@beispiel.de"
                        value={form.email}
                        onChange={(e) => setField('email', e.target.value)}
                        onBlur={() => markTouched('email')}
                        aria-required
                        aria-invalid={Boolean(errors.email) || undefined}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={inputClass(Boolean(errors.email))}
                      />
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      id="phone"
                      label="Telefon"
                      required
                      error={errors.phone}
                    >
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="0151 12345678"
                        value={form.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        onBlur={() => markTouched('phone')}
                        aria-required
                        aria-invalid={Boolean(errors.phone) || undefined}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={inputClass(Boolean(errors.phone))}
                      />
                    </Field>

                    <Field id="bezirk" label="Bezirk">
                      <select
                        id="bezirk"
                        name="bezirk"
                        value={form.bezirk}
                        onChange={(e) => setField('bezirk', e.target.value)}
                        className={inputClass(false)}
                      >
                        <option value="">Bezirk wählen</option>
                        {bezirke.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field
                      id="projektTyp"
                      label="Projekt-Art"
                      required
                      error={errors.projektTyp}
                    >
                      <select
                        id="projektTyp"
                        name="projektTyp"
                        value={form.projektTyp}
                        onChange={(e) => setField('projektTyp', e.target.value as ProjektTyp)}
                        onBlur={() => markTouched('projektTyp')}
                        aria-required
                        aria-invalid={Boolean(errors.projektTyp) || undefined}
                        aria-describedby={errors.projektTyp ? 'projektTyp-error' : undefined}
                        className={inputClass(Boolean(errors.projektTyp))}
                      >
                        <option value="">Bitte wählen</option>
                        {projektTypen.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field id="zeitrahmen" label="Wann brauchen Sie es?">
                      <select
                        id="zeitrahmen"
                        name="zeitrahmen"
                        value={form.zeitrahmen}
                        onChange={(e) => setField('zeitrahmen', e.target.value as Zeitrahmen)}
                        className={inputClass(false)}
                      >
                        <option value="">Bitte wählen</option>
                        {zeitrahmen.map((z) => (
                          <option key={z} value={z}>
                            {z}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field id="anliegen" label="Beschreiben Sie Ihr Projekt">
                    <textarea
                      id="anliegen"
                      name="anliegen"
                      rows={4}
                      placeholder="z.B. Einbauschrank für Schlafzimmer, 3,20 m breit, mit Schiebetüren in Esche-Furnier. Skizze kann ich per WhatsApp nachreichen."
                      value={form.anliegen}
                      onChange={(e) => setField('anliegen', e.target.value)}
                      className={`${inputClass(false)} resize-none`}
                    />
                    <p className="mt-2 text-xs text-stone-500">
                      Tipp: Maße, Holzwunsch und ein Foto vom Raum reichen für ein erstes
                      Festpreisangebot. Skizzen gerne per WhatsApp nachreichen.
                    </p>
                  </Field>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-stone-700">
                      <input
                        type="checkbox"
                        checked={form.dsgvo}
                        onChange={(e) => setField('dsgvo', e.target.checked)}
                        onBlur={() => markTouched('dsgvo')}
                        aria-required
                        aria-invalid={Boolean(errors.dsgvo) || undefined}
                        aria-describedby={errors.dsgvo ? 'dsgvo-error' : undefined}
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-2 border-stone-300 text-amber-800 accent-amber-800 focus-visible:ring-2 focus-visible:ring-amber-700/40"
                      />
                      <span>
                        Ich habe die{' '}
                        <a
                          href="#datenschutz"
                          className="font-medium text-stone-900 underline underline-offset-2 hover:text-amber-800"
                        >
                          Datenschutzerklärung
                        </a>{' '}
                        gelesen und stimme der Verarbeitung meiner Daten zur Anfragenbearbeitung
                        zu. <span className="text-red-600">*</span>
                      </span>
                    </label>
                    {errors.dsgvo && (
                      <p
                        id="dsgvo-error"
                        role="alert"
                        className="mt-2 text-sm font-medium text-red-600"
                      >
                        {errors.dsgvo}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={
                      reduce
                        ? undefined
                        : {
                            scale: 1.015,
                            transition: { type: 'spring', stiffness: 320, damping: 22 },
                          }
                    }
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    className="mt-2 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-amber-800 px-8 text-base font-semibold text-white shadow-lg shadow-amber-900/20 transition-colors hover:bg-amber-900 sm:text-lg"
                  >
                    <Send className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    Festpreisangebot anfordern
                  </motion.button>

                  <p className="text-center text-xs text-stone-500">
                    <span className="text-red-600">*</span> Pflichtfelder · Aufmaß und
                    Beratung im S-Bahn-Ring kostenlos
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function inputClass(hasError: boolean) {
  return [
    'w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-stone-900 placeholder:text-stone-400',
    'transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40',
    hasError
      ? 'border-red-500 focus:border-red-600'
      : 'border-stone-200 focus:border-amber-800',
  ].join(' ');
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-stone-900"
      >
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-sm font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
