import Link from 'next/link';
import TrustBar from './components/TrustBar';
import Werkstatt from './components/Werkstatt';
import Materialien from './components/Materialien';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Calculator from './components/Calculator';
import About from './components/About';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const WHATSAPP_HREF =
  'https://wa.me/4917088112233?text=Hallo%2C%20ich%20m%C3%B6chte%20ein%20Ma%C3%9Fm%C3%B6bel%20anfragen.';

export default function Home() {
  return (
    <>
      <section
        aria-label="Holzwerk Berlin Hero"
        className="wood-grain relative isolate min-h-[90vh] w-full overflow-hidden bg-stone-50"
      >
        {/* Decorative wood-color gradient blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-24 h-[520px] w-[520px] rounded-full bg-amber-700/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-amber-900/10 blur-3xl"
        />

        {/* Falling sawdust shavings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[
            { left: '12%', delay: '0s', size: 6 },
            { left: '28%', delay: '1.2s', size: 4 },
            { left: '46%', delay: '2.8s', size: 5 },
            { left: '64%', delay: '0.6s', size: 7 },
            { left: '82%', delay: '3.4s', size: 4 },
            { left: '92%', delay: '1.8s', size: 6 },
          ].map((s, i) => (
            <span
              key={i}
              className="shaving absolute top-0 block rounded-sm bg-amber-700/60"
              style={{
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size * 1.6}px`,
                animationDelay: s.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-16">
          <p className="hero-meta font-mono-meta mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-amber-900/15 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-900 backdrop-blur">
            <span
              aria-hidden="true"
              className="live-dot inline-block h-2 w-2 rounded-full bg-emerald-600"
            />
            Werkstatt Kreuzberg · Auftragsbücher offen
          </p>

          <h1 className="hero-headline max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl xl:text-7xl">
            Möbel auf den{' '}
            <span className="italic font-normal text-amber-800">Millimeter</span>{' '}
            — aus Berliner Werkstatt.
          </h1>

          <p className="hero-subheadline mt-7 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl lg:text-2xl">
            Einbauschränke, Maßmöbel, Innenausbau. Wir zeichnen, fräsen, liefern
            und montieren — alles aus einer Hand. Lieferzeit 4–6 Wochen.
          </p>

          <div className="hero-ctas mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-amber-800 px-8 text-base font-semibold text-white shadow-lg shadow-amber-900/20 transition-all hover:bg-amber-900 hover:shadow-amber-900/30 sm:text-lg"
            >
              Skizze per WhatsApp schicken
            </a>
            <Link
              href="#materialien"
              className="text-base font-medium text-stone-700 underline underline-offset-4 transition-colors hover:text-amber-900 sm:text-lg"
            >
              Holzarten ansehen ↓
            </Link>
          </div>

          <ul className="hero-meta font-mono-meta mt-12 flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-wider text-stone-500">
            <li>Tischler-Innung Berlin</li>
            <li aria-hidden>·</li>
            <li>Meisterbetrieb seit 2007</li>
            <li aria-hidden>·</li>
            <li>4.9 / 5 · 73 Bewertungen</li>
          </ul>
        </div>
      </section>

      <TrustBar />
      <Werkstatt />
      <Services />
      <Materialien />
      <Gallery />
      <Calculator />
      <About />
      <Reviews />
      <FAQ />
      <ContactForm />
      <Footer />
    </>
  );
}
