import { motion } from 'framer-motion';
import {
  Award,
  CalendarCheck,
  Flower2,
  Gem,
  HeartHandshake,
  Leaf,
  Menu,
  MessageCircle,
  MoonStar,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const WHATSAPP_URL =
  'https://wa.me/393000000000?text=Ciao%20New%20Hera%2C%20vorrei%20prenotare%20un%20appuntamento.';

const navItems = ['Servizi', 'Esperienza', 'Gallery', 'Recensioni'];

const services = [
  {
    icon: Sparkles,
    title: 'Estetica base',
    text: 'Manicure, pedicure, epilazione e trattamenti essenziali curati con precisione e delicatezza.',
  },
  {
    icon: Gem,
    title: 'Estetica avanzata',
    text: 'Percorsi mirati per viso e corpo, pensati per valorizzare la pelle con protocolli professionali.',
  },
  {
    icon: Leaf,
    title: 'Massaggi',
    text: 'Rituali distensivi e drenanti per alleggerire il corpo, rilassare la mente e ritrovare respiro.',
  },
  {
    icon: MoonStar,
    title: 'Riequilibrio energetico',
    text: 'Esperienze sensoriali per sciogliere tensioni, recuperare centratura e concederti presenza.',
  },
];

const reasons = [
  { icon: Award, title: 'Metodo professionale', text: 'Ogni trattamento nasce da ascolto, diagnosi e cura del dettaglio.' },
  { icon: Flower2, title: 'Atmosfera calma', text: 'Ambienti morbidi, profumi discreti e una ritualità che rallenta il tempo.' },
  { icon: HeartHandshake, title: 'Percorsi su misura', text: 'Proposte personalizzate per pelle, corpo, ritmi e desideri reali.' },
  { icon: CalendarCheck, title: 'Prenotazione semplice', text: 'Contatto diretto su WhatsApp per scegliere giorno, orario e trattamento.' },
];

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    alt: 'Lettino spa con asciugamani e fiori',
    span: 'md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
    alt: 'Trattamento viso rilassante',
  },
  {
    src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80',
    alt: 'Massaggio benessere in cabina',
  },
  {
    src: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=900&q=80',
    alt: 'Prodotti beauty premium',
    span: 'md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    alt: 'Dettaglio mani e rituale beauty',
  },
  {
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    alt: 'Cura viso con texture luminosa',
  },
];

const reviews = [
  {
    name: 'Chiara M.',
    text: 'Un luogo dove ci si sente ascoltate davvero. Trattamento impeccabile e atmosfera meravigliosa.',
  },
  {
    name: 'Elena R.',
    text: 'Eleganza, delicatezza e tanta professionalita. Ogni appuntamento diventa un momento solo mio.',
  },
  {
    name: 'Martina S.',
    text: 'Ho prenotato per un massaggio e sono uscita leggera. Esperienza curata in ogni dettaglio.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? 'bg-ivory/88 shadow-sm backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#" className="group leading-none" aria-label="New Hera Beauty Experience home">
          <span className="block font-display text-xl font-semibold tracking-wide text-cocoa md:text-2xl">New Hera</span>
          <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.34em] text-aurea">Beauty Experience</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Navigazione principale">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <WhatsAppButton label="WhatsApp" compact />
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/10 bg-ivory/70 text-cocoa backdrop-blur md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Chiudi menu' : 'Apri menu'}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-5 mb-4 rounded-[1.5rem] border border-cocoa/10 bg-ivory/95 p-5 shadow-soft backdrop-blur-xl md:hidden"
        >
          <div className="grid gap-4">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="font-medium text-cocoa" onClick={() => setOpen(false)}>
                {item}
              </a>
            ))}
            <WhatsAppButton label="Prenota su WhatsApp" />
          </div>
        </motion.div>
      )}
    </header>
  );
}

function WhatsAppButton({ label = 'Prenota su WhatsApp', compact = false }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-full border border-aurea/60 bg-cocoa text-ivory shadow-glow transition duration-300 hover:-translate-y-0.5 hover:bg-[#5b4133] ${
        compact ? 'px-5 py-3 text-sm' : 'px-6 py-4 text-sm font-semibold'
      }`}
    >
      <MessageCircle size={18} className="transition duration-300 group-hover:scale-110" />
      {label}
    </a>
  );
}

function SectionIntro({ eyebrow, title, text, center = false }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
      className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.36em] text-aurea">{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold leading-tight text-cocoa md:text-6xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-8 text-cocoa/70 md:text-lg">{text}</p>}
    </motion.div>
  );
}

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-ivory font-sans text-cocoa">
      <Header />

      <main>
        <section className="relative flex min-h-[100svh] items-end bg-linen pt-20 md:min-h-screen md:items-center md:pt-24">
          <div className="absolute inset-0 bg-grain opacity-70" />
          <div className="absolute right-0 top-0 h-[48svh] w-full overflow-hidden opacity-70 md:h-full md:w-[46%] md:opacity-100 lg:opacity-100 max-lg:md:opacity-25">
            <img
              src="https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1300&q=82"
              alt="Ambiente spa elegante e rilassante"
              className="h-full w-full object-cover object-[56%_20%] md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-linen/10 via-linen/62 to-linen md:bg-gradient-to-r md:from-linen md:via-linen/45 md:to-transparent" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-10 pt-[36svh] md:px-8 md:py-16 lg:grid-cols-[1.06fr_.94fr]">
            <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.16 }} className="max-w-3xl">
              <motion.p variants={fadeUp} className="mb-4 max-w-[18rem] text-[0.64rem] font-bold uppercase leading-5 tracking-[0.32em] text-aurea sm:max-w-none sm:text-xs sm:tracking-[0.42em] md:mb-5">
                Centro estetico a Busnago, MI
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="max-w-[11ch] font-display text-[clamp(2.65rem,12vw,4.15rem)] font-semibold leading-[0.98] text-cocoa sm:max-w-3xl sm:text-6xl sm:leading-[1.03] lg:text-7xl"
              >
                La tua bellezza merita tempo, cura e armonia.
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-5 max-w-[22rem] text-base leading-8 text-cocoa/76 sm:max-w-2xl sm:text-lg md:mt-7 md:text-xl md:leading-9">
                Un'esperienza dedicata al benessere del corpo e della mente nel cuore di Busnago.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-4">
                <WhatsAppButton />
                <a href="#servizi" className="inline-flex justify-center px-6 py-3 text-sm font-semibold text-cocoa underline decoration-aurea/50 underline-offset-8 transition hover:text-aurea md:py-4">
                  Scopri i trattamenti
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: 'easeOut', delay: 0.25 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border border-white/70 bg-shell p-3 shadow-soft">
                <img
                  src="https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=900&q=82"
                  alt="Trattamento beauty premium"
                  className="h-full w-full rounded-t-full rounded-b-[1.55rem] object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-10 max-w-64 rounded-[1.4rem] border border-white/80 bg-ivory/90 p-5 shadow-soft backdrop-blur">
                <div className="mb-3 flex text-aurea">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="font-display text-2xl leading-tight text-cocoa">Rituali beauty pensati per farti tornare a respirare.</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="servizi" className="section bg-ivory">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionIntro
              eyebrow="Trattamenti"
              title="Percorsi essenziali, avanzati e sensoriali."
              text="Ogni servizio e costruito intorno alla persona: risultati visibili, gesti accurati e una qualita silenziosa che si percepisce subito."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <motion.article
                  key={service.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                  className="service-card group"
                >
                  <service.icon className="mb-8 text-aurea transition duration-500 group-hover:scale-110" size={32} />
                  <h3 className="font-display text-2xl font-semibold text-cocoa">{service.title}</h3>
                  <p className="mt-4 leading-7 text-cocoa/66">{service.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="esperienza" className="relative bg-cocoa py-24 text-ivory md:py-32">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1571646034647-52e6ea84b28c?auto=format&fit=crop&w=1600&q=82"
              alt="Rituale benessere con oli e texture naturali"
              className="h-full w-full object-cover opacity-24"
            />
            <div className="absolute inset-0 bg-cocoa/78" />
          </div>
          <div className="relative mx-auto max-w-5xl px-5 text-center md:px-8">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-6 text-xs font-bold uppercase tracking-[0.42em] text-aurea"
            >
              Beauty ritual
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85 }}
              className="font-display text-5xl font-semibold leading-tight md:text-7xl"
            >
              Non e solo estetica. E il tuo momento.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-ivory/78"
            >
              Un tempo protetto in cui il corpo si distende, la pelle ritrova luce e la mente lascia fuori il rumore della giornata.
            </motion.p>
          </div>
        </section>

        <section className="section bg-linen">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionIntro
              eyebrow="Perche sceglierci"
              title="Una bellezza discreta, competente, profondamente tua."
              center
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                  className="rounded-[1.6rem] border border-cocoa/8 bg-ivory/80 p-7 shadow-[0_12px_40px_rgba(107,79,63,.07)]"
                >
                  <reason.icon size={28} className="text-aurea" />
                  <h3 className="mt-6 font-display text-2xl font-semibold">{reason.title}</h3>
                  <p className="mt-3 leading-7 text-cocoa/66">{reason.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="section bg-ivory">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionIntro
              eyebrow="Gallery"
              title="Dettagli morbidi, luce naturale, bellezza che respira."
              text="Immagini placeholder selezionate per restituire la direzione visiva: minimal luxury, spa editoriale, texture delicate."
            />
            <div className="mt-14 grid auto-rows-[220px] gap-5 md:grid-cols-3 md:auto-rows-[260px]">
              {gallery.map((image, index) => (
                <motion.figure
                  key={image.src}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.06 }}
                  className={`group overflow-hidden rounded-[1.4rem] bg-shell shadow-soft ${image.span ?? ''}`}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section id="recensioni" className="section bg-linen">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <SectionIntro
              eyebrow="Recensioni"
              title="La cura si sente. E rimane."
              text="Voci di clienti che hanno scelto New Hera per regalarsi un'esperienza bella, calma e professionale."
              center
            />
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                  className="rounded-[1.6rem] border border-cocoa/8 bg-ivory p-8 shadow-soft"
                >
                  <div className="mb-6 flex text-aurea">
                    {[...Array(5)].map((_, starIndex) => (
                      <Star key={starIndex} size={17} fill="currentColor" />
                    ))}
                  </div>
                  <p className="font-display text-2xl leading-snug text-cocoa">"{review.text}"</p>
                  <p className="mt-7 text-sm font-bold uppercase tracking-[0.25em] text-cocoa/55">{review.name}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative flex min-h-screen items-center bg-cocoa py-24 text-ivory">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=82"
              alt="Massaggio rilassante in centro estetico"
              className="h-full w-full object-cover opacity-30"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cocoa/80 via-cocoa/72 to-cocoa/90" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85 }}
            className="relative mx-auto max-w-4xl px-5 text-center md:px-8"
          >
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.42em] text-aurea">Prenota il tuo tempo</p>
            <h2 className="font-display text-5xl font-semibold leading-tight md:text-7xl">Lascia che la prossima ora sia tutta per te.</h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-9 text-ivory/78">
              Scrivici su WhatsApp per scegliere il trattamento piu adatto e fissare il tuo appuntamento a Busnago.
            </p>
            <div className="mt-10">
              <WhatsAppButton />
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="bg-ivory px-5 py-12 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-cocoa/10 pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-cocoa">New Hera Beauty Experience</p>
            <p className="mt-2 text-sm text-cocoa/62">Busnago, MI - Centro estetico, benessere e cura della persona.</p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-cocoa/68 md:items-end">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="transition hover:text-aurea">
              Prenota su WhatsApp
            </a>
            <span>© 2026 New Hera Beauty Experience. Tutti i diritti riservati.</span>
          </div>
        </div>
      </footer>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_48px_rgba(37,211,102,.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(37,211,102,.45)]"
        aria-label="Prenota su WhatsApp"
      >
        <MessageCircle size={25} />
      </a>
    </div>
  );
}

export default App;
