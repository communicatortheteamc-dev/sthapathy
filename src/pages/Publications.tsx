import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type Ref,
} from 'react';
import { motion, useInView } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Languages,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  Diya,
  Embers,
  Frieze,
  GopuramSkyline,
  Kalasha,
  LotusDivider,
  Mandala,
  TempleBell,
  Toran,
  templeStyles,
} from '../components/publications/TempleOrnaments';

const STOREFRONT_URL = 'https://www.amazon.in/storefront?me=ALQDCUUNAW3UX&ref_=ssf_share';
const WHATSAPP_NUMBER = '919090243939';
const WHATSAPP_DISPLAY = '+91 90902 43939';
const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const GENERAL_ENQUIRY = whatsappLink(
  'Namaste! I would like to enquire about the publications of Sthapathya Veda Research Foundation.'
);

const CINZEL = "font-['Cinzel']";
const TELUGU = "font-['Noto_Serif_Telugu']";
const CORMORANT = "font-['Cormorant_Garamond']";

type Book = {
  slug: string;
  title: string;
  teluguTitle: string;
  subtitle: string;
  authors: { name: string; role?: string }[];
  price: number;
  pages: number;
  published: string;
  isbn: string;
  amazonUrl: string;
  cover: string;
  spineColor: string;
  images: string[];
  description: string[];
};

const bookImages = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/books/${slug}/${i + 1}.jpg`);

const books: Book[] = [
  {
    slug: 'aalaya-vignanam',
    title: 'Aalaya Vignanam',
    teluguTitle: 'ఆలయ విజ్ఞానం',
    subtitle: 'Temple Architecture, Sculpture, Vaastu & Temple Construction Traditions',
    authors: [{ name: 'D.N.V. Prasad Sthapathy' }],
    price: 300,
    pages: 180,
    published: '2 October 2025',
    isbn: '978-8199379855',
    amazonUrl: 'https://www.amazon.in/dp/8199379855',
    cover: '/books/aalaya-vignanam/cover.jpg',
    spineColor: 'linear-gradient(90deg,#0b2f3d,#134a5e 50%,#0b2f3d)',
    images: bookImages('aalaya-vignanam', 5),
    description: [
      'Aalaya Vignanam is an authoritative Telugu book on the heritage of Indian temple architecture and sculpture. It looks at what makes Telugu sculptural traditions distinct and explains the art and science of temple construction.',
      'The book covers the styles of temple architecture that developed across regions and periods, the principles of temple Vaastu, and traditional construction methods based on the classical Sastras. It is written for students of architecture, devotees, scholars of Indian art history and anyone interested in sacred design.',
    ],
  },
  {
    slug: 'jirnodharana',
    title: 'Silpagama Sastrallo Aalaya Jirnodharana – Mahakumbha\u00ADbhishekam',
    teluguTitle: 'శిల్పాగమశాస్త్రాల్లో ఆలయ జీర్ణోద్ధరణ మహాకుంభాభిషేకం',
    subtitle: 'Vidhi Vidhanalu · Volume 1',
    authors: [{ name: 'Emani Sivanagi Reddy Sthapathi' }, { name: 'D.N.V. Prasad Sthapathi' }],
    price: 200,
    pages: 180,
    published: '18 September 2025',
    isbn: '978-8199379831',
    amazonUrl: 'https://www.amazon.in/dp/8199379839',
    cover: '/books/jirnodharana/cover.jpg',
    spineColor: 'linear-gradient(90deg,#3e1f08,#6a3a14 50%,#3e1f08)',
    images: bookImages('jirnodharana', 7),
    description: [
      'A Telugu guide to Jirnodharana, the traditional system of temple repair, restoration and reconstruction. It explains the rules of the classical Shilpagama Shastras for practising sthapathis, structural engineers and heritage conservationists.',
      'The book follows 1,800 years of temple building in the Telugu lands, from 1st-century brick structures and rock-cut caves to 18th-century stone temples with lime-stucco work. It sets out a step-by-step method for restoration that keeps the original style and sacred proportions of each temple.',
    ],
  },
  {
    slug: 'mayamata',
    title: 'Sri Mayamata Silpasastramu',
    teluguTitle: 'శ్రీ మయమత శిల్పశాస్త్రము',
    subtitle: 'Pratima Lakshanamu · Silpa Sastram (Aalaya Vignanam)',
    authors: [
      { name: 'Kandukuri Venkata Sathyabrahmacharya, M.A.', role: 'Translator' },
      { name: 'D.N.V. Prasad Sthapathy', role: 'Editor' },
    ],
    price: 300,
    pages: 192,
    published: '8 June 2026',
    isbn: '978-8199379893',
    amazonUrl: 'https://www.amazon.in/dp/8199379898',
    cover: '/books/mayamata/cover.jpg',
    spineColor: 'linear-gradient(90deg,#3d0a04,#6e170a 50%,#3d0a04)',
    images: bookImages('mayamata', 6),
    description: [
      'A complete Telugu edition of the Mayamata Shilpa Shastra, from the lineage of Maya Maharshi. The Shilpa Shastras bring together spiritual discipline, cosmic geometry and exact aesthetic measurement.',
      'Translated by Sriman Kandukuri Venkata Satyabrahmacharya and edited by D.N.V. Prasad Sthapathy, with detailed illustrations that make the measurements and symbols of the text easy to follow. The editor’s field work includes the Statue of Equality (Bhagavad Ramanujacharya). Written for architects, Vaastu consultants, sculptors and scholars.',
    ],
  },
];

const TOTAL_PAGES = books.reduce((sum, b) => sum + b.pages, 0);

const scrollToBook = (slug: string) =>
  document.getElementById(`book-${slug}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/* ---------- 3D book ---------- */

const Book3D = ({
  book,
  width,
  thickness = 26,
  transform,
  bookRef,
}: {
  book: Book;
  width: string;
  thickness?: number;
  transform: string;
  bookRef?: Ref<HTMLDivElement>;
}) => (
  <div className="tp-book-scene" style={{ '--w': width, '--t': `${thickness}px` } as CSSProperties}>
    <div ref={bookRef} className="tp-book" style={{ transform }}>
      <div className="tp-back" style={{ background: book.spineColor }} />
      <div className="tp-pages" />
      <div className="tp-pages-top" />
      <div className="tp-spine" style={{ background: book.spineColor }}>
        <span
          className={`${TELUGU} text-[#f3d27a] text-[11px] whitespace-nowrap overflow-hidden`}
          style={{ writingMode: 'vertical-rl', maxHeight: '86%' }}
        >
          {book.teluguTitle}
        </span>
      </div>
      <div className="tp-front">
        <img src={book.cover} alt={`${book.title} cover`} draggable={false} />
      </div>
    </div>
  </div>
);

/* ---------- Count-up number ---------- */

const CountUp = ({ to, duration = 1600 }: { to: number; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration]);
  return <span ref={ref}>{value}</span>;
};

/* ---------- Buttons ---------- */

const shine =
  'pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full';

const GoldButton = ({ href, onClick, children }: { href?: string; onClick?: () => void; children: ReactNode }) => {
  const cls =
    'group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f3d27a] via-[#d4a857] to-[#a87a2a] text-[#2a1c08] font-semibold px-6 py-3 shadow-[0_10px_30px_-8px_rgba(212,168,87,0.7)] hover:shadow-[0_14px_36px_-6px_rgba(212,168,87,0.9)] hover:-translate-y-0.5 transition-all';
  const inner = (
    <>
      <span className={shine} />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <button onClick={onClick} className={cls}>
      {inner}
    </button>
  );
};

const GhostButton = ({ onClick, children }: { onClick: () => void; children: ReactNode }) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-2 rounded-full border border-[#d4a857]/70 text-[#f3d27a] font-semibold px-6 py-3 hover:bg-[#d4a857]/15 hover:border-[#f3d27a] hover:-translate-y-0.5 transition-all"
  >
    {children}
  </button>
);

/* ---------- Preview viewer ---------- */

type ViewerState = { book: Book; index: number } | null;

const PreviewViewer = ({
  state,
  onClose,
  onChange,
}: {
  state: NonNullable<ViewerState>;
  onClose: () => void;
  onChange: (index: number) => void;
}) => {
  const { book, index } = state;
  const total = book.images.length;
  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange]);
  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, prev, next]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-[#120b04]/95 backdrop-blur-md flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Preview of ${book.title}`}
      onClick={onClose}
    >
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vmin] text-[#d4a857] opacity-[0.06]" />

      <div
        className="relative flex items-center justify-between gap-4 px-4 md:px-8 py-4 border-b border-[#d4a857]/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className={`${CINZEL} text-[#d4a857] text-xs tracking-[0.3em]`}>LOOK INSIDE</p>
          <h3 className={`${CINZEL} text-white text-lg md:text-xl truncate`}>{book.title}</h3>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className={`${CINZEL} hidden sm:inline text-[#d5c8b5] text-sm tabular-nums`}>
            {index + 1} / {total}
          </span>
          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#d4a857] hover:bg-[#e2b968] text-[#2a1c08] font-semibold text-sm px-4 py-2 rounded-full transition-colors"
          >
            <ShoppingCart size={16} /> Buy ₹{book.price}
          </a>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close preview"
          >
            <X size={22} />
          </button>
        </div>
      </div>

      <div className="relative flex-1 flex items-center justify-center px-14 md:px-24 py-6 min-h-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className="absolute left-2 md:left-6 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full border border-[#d4a857]/40 bg-black/30 hover:bg-[#d4a857] hover:text-[#2a1c08] text-[#f3d27a] flex items-center justify-center transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={28} />
        </button>
        <div className="h-full w-full flex items-center justify-center">
          <img
            key={book.images[index]}
            src={book.images[index]}
            alt={`${book.title} – preview ${index + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full object-contain rounded-md shadow-[0_25px_80px_-10px_rgba(0,0,0,0.9)] animate-[tp-fade_.4s_ease]"
          />
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className="absolute right-2 md:right-6 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full border border-[#d4a857]/40 bg-black/30 hover:bg-[#d4a857] hover:text-[#2a1c08] text-[#f3d27a] flex items-center justify-center transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      <div
        className="relative flex justify-center gap-2 md:gap-3 px-4 pb-5 pt-2 overflow-x-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {book.images.map((src, i) => (
          <button
            key={src}
            onClick={() => onChange(i)}
            className={`flex-shrink-0 w-14 h-16 md:w-16 md:h-20 rounded-md overflow-hidden bg-[#2a1c08] border-2 transition-all ${
              i === index ? 'border-[#d4a857] scale-105' : 'border-transparent opacity-50 hover:opacity-100'
            }`}
            aria-label={`Show preview ${i + 1}`}
          >
            <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  );
};

/* ---------- Hero ---------- */

// Symmetric fan: side books angle inwards, centre book faces forward. All stand on one pedestal.
const heroFan = [
  { transform: 'rotateY(30deg)', width: 'clamp(100px, 10.5vw, 148px)', delay: 0.5, wrap: 'z-10 -mr-[clamp(18px,2.6vw,38px)] group-hover:-translate-x-4' },
  { transform: 'rotateY(0deg)', width: 'clamp(128px, 13.5vw, 182px)', delay: 0.3, wrap: 'z-20' },
  { transform: 'rotateY(-30deg)', width: 'clamp(100px, 10.5vw, 148px)', delay: 0.7, wrap: 'z-10 -ml-[clamp(18px,2.6vw,38px)] group-hover:translate-x-4' },
];

const Hero = () => {
  const fanOrder = [books[1], books[0], books[2]];
  return (
    <section className="relative overflow-hidden bg-[#140d05] pt-[88px]">
      {/* atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(214,128,40,0.28),transparent_55%),radial-gradient(ellipse_at_15%_80%,rgba(120,60,20,0.35),transparent_50%)]" />
      <div className="absolute inset-0 tp-kolam opacity-50" />
      <Embers />

      {/* toran + bells */}
      <div className="absolute left-0 right-0 top-[88px] h-[70px] md:h-[84px] z-30 pointer-events-none">
        <Toran />
      </div>
      <TempleBell className="hidden md:block absolute top-[96px] left-[2%] w-7 h-32 z-30" />
      <TempleBell className="hidden md:block absolute top-[96px] right-[2%] w-7 h-32 z-30" delay={0.8} />

      <div className="relative z-20 container mx-auto px-6 pt-24 md:pt-28 pb-[clamp(150px,19vw,270px)]">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 items-center max-w-7xl mx-auto">
          {/* copy */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className={`${CINZEL} inline-flex items-center gap-3 text-[#d4a857] text-xs md:text-sm tracking-[0.35em]`}
            >
              <span className="h-px w-8 bg-[#d4a857]" /> PUBLICATIONS
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className={`${TELUGU} text-[#f3d27a]/90 text-xl md:text-2xl mt-5`}
            >
              ఆలయ విజ్ఞాన గ్రంథాలు
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className={`${CINZEL} text-white text-[2.1rem] md:text-5xl xl:text-[3.4rem] leading-[1.12] mt-3`}
            >
              Sacred Architecture,
              <span className="block tp-gold-text">Preserved in Print</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`${CORMORANT} text-[#e6dac5] text-xl md:text-2xl leading-relaxed mt-6 max-w-xl mx-auto lg:mx-0`}
            >
              Telugu books on temple architecture, sculpture and the Shilpa Shastras, written by
              master sthapathis of the Sthapathya Veda Research Foundation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-9 flex items-center justify-center lg:justify-start gap-6 md:gap-8"
            >
              {[
                { value: books.length, label: 'Publications' },
                { value: TOTAL_PAGES, label: 'Pages' },
                { value: null, label: 'Telugu Editions' },
              ].map((s, i) => (
                <div key={s.label} className="flex items-center gap-6 md:gap-8">
                  {i > 0 && <span className="w-1.5 h-1.5 rotate-45 bg-[#d4a857]" />}
                  <div>
                    <p className={`${CINZEL} text-3xl md:text-4xl text-[#f3d27a]`}>
                      {s.value === null ? <span className={TELUGU}>తె</span> : <CountUp to={s.value} />}
                    </p>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#b5a185] mt-1">{s.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4"
            >
              <GoldButton onClick={() => scrollToBook(books[0].slug)}>
                <BookOpen size={18} /> Explore the Books
              </GoldButton>
              <GhostButton onClick={() => scrollToBook('cta')}>
                <ShoppingCart size={18} /> Where to Buy
              </GhostButton>
            </motion.div>
          </div>

          {/* fanned 3D books on a pedestal */}
          <div className="relative h-[380px] md:h-[460px] flex items-center justify-center">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] md:w-[560px] aspect-square pointer-events-none">
              <div className="absolute inset-[15%] rounded-full bg-[radial-gradient(circle,rgba(255,180,80,0.45),transparent_65%)] tp-anim" style={{ animation: 'tp-glow 4s ease-in-out infinite' }} />
              <div className="absolute inset-0 tp-anim" style={{ animation: 'tp-spin 120s linear infinite' }}>
                <Mandala className="w-full h-full text-[#d4a857] opacity-30" />
              </div>
              <div className="absolute inset-[22%] tp-anim" style={{ animation: 'tp-spin-rev 80s linear infinite' }}>
                <Mandala className="w-full h-full text-[#f3d27a] opacity-25" strokeWidth={0.5} />
              </div>
            </div>

            <div className="relative flex flex-col items-center group">
              <div className="tp-anim" style={{ animation: 'tp-float 6s ease-in-out infinite' }}>
                <div className="flex items-end justify-center">
                  {fanOrder.map((book, i) => {
                    const pos = heroFan[i];
                    return (
                      <motion.button
                        key={book.slug}
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.1, delay: pos.delay, ease: [0.2, 0.8, 0.2, 1] }}
                        onClick={() => scrollToBook(book.slug)}
                        className={`relative ${pos.wrap} transition-transform duration-700 cursor-pointer`}
                        aria-label={`View ${book.title}`}
                      >
                        <div className="transition-transform duration-500 hover:-translate-y-4">
                          <Book3D book={book} width={pos.width} thickness={22} transform={pos.transform} />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
              {/* shadow + peetham */}
              <div className="h-4 w-[80%] -mt-1 rounded-[50%] bg-black/60 blur-md tp-anim" style={{ animation: 'tp-shadow 6s ease-in-out infinite' }} />
              <div className="mt-1 flex flex-col items-center w-[clamp(300px,36vw,470px)]">
                <div className="h-2 w-[78%] rounded-t-sm bg-gradient-to-b from-[#f3d27a] to-[#8a6420]" />
                <div className="h-3 w-[88%] bg-gradient-to-b from-[#b8862f] to-[#5a3d10]" />
                <div className="h-2 w-[94%] bg-[repeating-linear-gradient(90deg,#d4a857_0_6px,#8a6420_6px_9px)]" />
                <div className="h-3 w-full rounded-b-sm bg-gradient-to-b from-[#8a6420] to-[#2a1c08]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-[clamp(120px,17vw,250px)] z-10 pointer-events-none">
        <GopuramSkyline frontColor="#3a2810" backColor="#24170a" />
      </div>
    </section>
  );
};

/* ---------- Sanctum (arch niche holding the 3D book) ---------- */

const DEFAULT_TILT = 'rotateY(24deg) rotateX(-6deg)';

const Sanctum = ({ book, onPreview }: { book: Book; onPreview: (i: number) => void }) => {
  const bookRef = useRef<HTMLDivElement>(null);

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (bookRef.current) {
      bookRef.current.style.transform = `rotateY(${18 + x * 40}deg) rotateX(${-6 - y * 16}deg)`;
    }
  };
  const onLeave = () => {
    if (bookRef.current) bookRef.current.style.transform = DEFAULT_TILT;
  };

  return (
    <div className="relative mx-auto w-full max-w-[420px] pt-12">
      <Kalasha className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-14 z-10 drop-shadow-[0_0_12px_rgba(243,210,122,0.6)]" />

      <div className="relative">
      {/* pilasters */}
      {['-left-4', '-right-4'].map((side) => (
        <div key={side} className={`hidden sm:block absolute ${side} bottom-0 top-[40%] w-3 rounded-sm bg-[repeating-linear-gradient(180deg,#b8862f_0_10px,#6e4c14_10px_12px,#d4a857_12px_30px)] opacity-70`}>
          <div className="absolute -top-3 -left-1.5 w-6 h-3 rounded-sm bg-[#d4a857]" />
        </div>
      ))}

      <div className="rounded-t-[999px] p-[3px] bg-gradient-to-b from-[#f3d27a] via-[#8a6420] to-[#d4a857]/40 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="rounded-t-[999px] p-[8px] bg-[#2a1c08]">
          <div
            className="relative rounded-t-[999px] overflow-hidden aspect-[3/4] border border-[#d4a857]/35 bg-[radial-gradient(circle_at_50%_42%,#7a5222_0%,#3a2810_48%,#1c1206_100%)] cursor-pointer group"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            onClick={() => onPreview(0)}
            role="button"
            aria-label={`Look inside ${book.title}`}
          >
            <div className="absolute inset-0 tp-kolam opacity-40" />
            <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[135%] aspect-square tp-anim" style={{ animation: 'tp-spin 90s linear infinite' }}>
              <Mandala className="w-full h-full text-[#d4a857] opacity-25" />
            </div>
            <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[70%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,190,90,0.45),transparent_65%)] tp-anim" style={{ animation: 'tp-glow 3.5s ease-in-out infinite' }} />

            <div className="absolute inset-x-0 top-[13%] flex flex-col items-center">
              <div className="tp-anim" style={{ animation: 'tp-float 6s ease-in-out infinite' }}>
                <Book3D book={book} width="clamp(150px, 36vw, 205px)" thickness={book.pages > 185 ? 28 : 25} transform={DEFAULT_TILT} bookRef={bookRef} />
              </div>
              <div className="mt-5 h-4 w-40 rounded-[50%] bg-black/70 blur-md tp-anim" style={{ animation: 'tp-shadow 6s ease-in-out infinite' }} />
            </div>

            {/* peetham (pedestal) */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
              <div className="h-2 w-[46%] rounded-t-sm bg-gradient-to-b from-[#f3d27a] to-[#8a6420]" />
              <div className="h-3 w-[58%] bg-gradient-to-b from-[#b8862f] to-[#5a3d10]" />
              <div className="h-2 w-[66%] bg-[repeating-linear-gradient(90deg,#d4a857_0_6px,#8a6420_6px_9px)]" />
              <div className="h-4 w-[76%] bg-gradient-to-b from-[#8a6420] to-[#3a2810]" />
            </div>

            <span className="absolute top-[64%] left-1/2 -translate-x-1/2 hidden md:inline-flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur px-3 py-1 text-xs text-[#f3d27a] opacity-0 group-hover:opacity-100 transition-opacity">
              <Eye size={13} /> Look inside
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-sm bg-gradient-to-b from-[#d4a857] to-[#6e4c14]" />
      <div className="mx-auto h-2 w-[110%] -ml-[5%] rounded-sm bg-gradient-to-b from-[#8a6420] to-[#3a2810]" />
      </div>

      {/* look-inside strip */}
      <div className="mt-8 text-center">
        <p className={`${CINZEL} text-[11px] tracking-[0.3em] text-[#d4a857] mb-3`}>LOOK INSIDE</p>
        <div className="flex justify-center gap-1.5 sm:gap-2">
          {book.images.map((src, i) => (
            <button
              key={src}
              onClick={() => onPreview(i)}
              className="w-10 h-12 sm:w-12 sm:h-14 rounded-md overflow-hidden border border-[#d4a857]/40 hover:border-[#f3d27a] hover:-translate-y-1 hover:shadow-[0_8px_20px_-6px_rgba(212,168,87,0.7)] transition-all"
              aria-label={`Open preview image ${i + 1}`}
            >
              <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- Book section ---------- */

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] },
});

const BookSection = ({
  book,
  number,
  reversed,
  onPreview,
}: {
  book: Book;
  number: number;
  reversed: boolean;
  onPreview: (index: number) => void;
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id={`book-${book.slug}`}
      className={`relative scroll-mt-24 py-16 md:py-24 overflow-hidden ${number % 2 ? 'bg-[#3a2810]' : 'bg-[#31210c]'}`}
    >
      <div className="absolute inset-0 tp-kolam opacity-30" />
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(212,140,60,0.18),transparent_60%)] ${
          reversed ? 'right-[-150px]' : 'left-[-150px]'
        }`}
      />

      <div className="relative container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: reversed ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className={reversed ? 'lg:order-2' : ''}
          >
            <Sanctum book={book} onPreview={onPreview} />
          </motion.div>

          <div className={`min-w-0 ${reversed ? 'lg:order-1' : ''}`}>
            <motion.div {...reveal(0)} className="flex items-center gap-4">
              <span className={`${CINZEL} tp-outline-num text-6xl md:text-7xl leading-none`}>
                {String(number).padStart(2, '0')}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-[#d4a857]/60 to-transparent" />
              <span className={`${CINZEL} inline-flex items-center gap-1.5 text-[10px] tracking-[0.25em] text-[#d4a857] border border-[#d4a857]/40 rounded-full px-3 py-1`}>
                <Languages size={12} /> TELUGU EDITION
              </span>
            </motion.div>

            <motion.p {...reveal(0.1)} className={`${TELUGU} text-[#f3d27a] text-xl md:text-2xl leading-relaxed mt-6`}>
              {book.teluguTitle}
            </motion.p>
            <motion.h2 {...reveal(0.18)} className={`${CINZEL} text-white text-[1.65rem] sm:text-3xl lg:text-[2.1rem] xl:text-[2.6rem] leading-tight mt-2 break-words`}>
              {book.title}
            </motion.h2>
            <motion.p {...reveal(0.24)} className={`${CORMORANT} italic text-[#d5c8b5] text-xl mt-2`}>
              {book.subtitle}
            </motion.p>

            <motion.div {...reveal(0.3)} className="mt-6">
              <p className={`${CINZEL} text-[10px] tracking-[0.3em] text-[#d4a857] mb-2.5`}>
                {book.authors.length > 1 ? 'AUTHORS' : 'AUTHOR'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {book.authors.map((author) => (
                  <span
                    key={author.name}
                    className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full border border-[#d4a857]/70 bg-gradient-to-r from-[#d4a857]/25 via-[#d4a857]/10 to-transparent pl-1.5 pr-4 py-1.5 shadow-[0_0_22px_-8px_rgba(243,210,122,0.8)]"
                  >
                    <span className={shine} />
                    <span className="relative w-7 h-7 rounded-full bg-gradient-to-b from-[#f3d27a] to-[#a87a2a] text-[#2a1c08] flex items-center justify-center flex-shrink-0">
                      <User size={15} />
                    </span>
                    <span className="relative leading-tight">
                      <span className={`${CINZEL} block text-[#fbe7b0] text-sm md:text-[15px] font-semibold tracking-wide`}>
                        {author.name}
                      </span>
                      {author.role && (
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#d4a857]">{author.role}</span>
                      )}
                    </span>
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div {...reveal(0.36)} className="mt-6 space-y-3 text-white/80 leading-relaxed">
              <p>{book.description[0]}</p>
              {expanded &&
                book.description.slice(1).map((para) => (
                  <motion.p key={para} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    {para}
                  </motion.p>
                ))}
              <button
                onClick={() => setExpanded((v) => !v)}
                className="text-sm text-[#d4a857] hover:text-[#f3d27a] underline underline-offset-4"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            </motion.div>

            <motion.dl {...reveal(0.42)} className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-7">
              {[
                { icon: FileText, label: 'Pages', value: book.pages },
                { icon: Calendar, label: 'Published', value: book.published },
                { icon: BookOpen, label: 'ISBN-13', value: book.isbn },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="relative rounded-lg px-3 py-3 bg-gradient-to-b from-[#4a3820]/80 to-[#2a1c08]/80 border border-[#d4a857]/20 hover:border-[#d4a857]/60 transition-colors"
                >
                  <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#b5a185] mb-1">
                    <Icon size={12} className="text-[#d4a857]" /> {label}
                  </dt>
                  <dd className="text-white text-sm font-medium break-words">{value}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div {...reveal(0.5)} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="mr-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#b5a185]">Price</p>
                <p className={`${CINZEL} text-4xl tp-gold-text`}>₹{book.price}</p>
              </div>
              <GhostButton onClick={() => onPreview(0)}>
                <Eye size={18} /> Preview
              </GhostButton>
              <GoldButton href={book.amazonUrl}>
                <ShoppingCart size={18} /> Buy on Amazon
              </GoldButton>
              <a
                href={whatsappLink(`Namaste! I would like to enquire about the book "${book.title}" (ISBN ${book.isbn}).`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${book.title} on WhatsApp`}
                className="group relative w-12 h-12 rounded-full border-2 border-[#25D366]/70 text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] flex items-center justify-center transition-colors"
              >
                <FaWhatsapp size={22} />
                <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-md bg-[#1e1408] px-3 py-1.5 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  Enquire on WhatsApp
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Closing call to action ---------- */

const ClosingCta = () => (
  <section id="book-cta" className="relative scroll-mt-24 overflow-hidden bg-[#140d05] py-24 md:py-32">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(214,128,40,0.25),transparent_60%)]" />
    <div className="absolute inset-0 tp-kolam opacity-40" />
    <Embers count={16} />
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] aspect-square tp-anim" style={{ animation: 'tp-spin 140s linear infinite' }}>
      <Mandala className="w-full h-full text-[#d4a857] opacity-[0.12]" />
    </div>

    <motion.div {...reveal(0)} className="relative container mx-auto px-6">
      <div className="relative max-w-3xl mx-auto pt-12">
        <Kalasha className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-16 z-10 drop-shadow-[0_0_14px_rgba(243,210,122,0.7)]" />
        <div className="rounded-t-[999px] p-[2px] bg-gradient-to-b from-[#f3d27a] via-[#8a6420]/70 to-transparent">
          <div className="rounded-t-[999px] bg-gradient-to-b from-[#2a1c08] to-[#140d05] px-6 md:px-16 pt-24 md:pt-32 pb-14 text-center">
            <div className="flex items-end justify-center gap-6 md:gap-10">
              <Diya className="hidden sm:block w-16 h-14 mb-2" />
              <p className={`${TELUGU} text-[#f3d27a] text-xl md:text-2xl`}>జ్ఞానం పంచుకుందాం</p>
              <Diya className="hidden sm:block w-16 h-14 mb-2" />
            </div>
            <h2 className={`${CINZEL} text-white text-3xl md:text-5xl leading-tight mt-4`}>
              Bring Sacred Knowledge <span className="tp-gold-text">Home</span>
            </h2>
            <LotusDivider className="mt-6" />
            <p className={`${CORMORANT} text-[#e6dac5] text-xl leading-relaxed mt-6 max-w-xl mx-auto`}>
              All our publications are sold on Amazon through the Purva Vedic Consultancy storefront,
              with delivery across India. For bulk orders or questions, message us on WhatsApp.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <GoldButton href={STOREFRONT_URL}>
                <ShoppingCart size={18} /> Visit our Amazon Store
              </GoldButton>
              <a
                href={GENERAL_ENQUIRY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold px-6 py-3 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)] hover:-translate-y-0.5 transition-all"
              >
                <FaWhatsapp size={20} /> {WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto h-3 w-[104%] -ml-[2%] rounded-sm bg-gradient-to-b from-[#d4a857] to-[#6e4c14]" />
        <div className="mx-auto h-2 w-[110%] -ml-[5%] rounded-sm bg-gradient-to-b from-[#8a6420] to-[#3a2810]" />
      </div>
    </motion.div>
  </section>
);

/* ---------- Page ---------- */

const Publications = () => {
  const [viewer, setViewer] = useState<ViewerState>(null);
  const closeViewer = useCallback(() => setViewer(null), []);
  const changeViewer = useCallback((index: number) => setViewer((v) => (v ? { ...v, index } : v)), []);

  return (
    <div className="min-h-screen bg-[#3a2810]">
      <style>{templeStyles}</style>

      <Hero />

      {/* collection heading */}
      <div className="relative bg-[#3a2810] pt-6 pb-2 text-center">
        <motion.div {...reveal(0)}>
          <p className={`${TELUGU} text-[#d4a857] text-lg`}>మా ప్రచురణలు</p>
          <h2 className={`${CINZEL} text-white text-3xl md:text-5xl mt-2`}>The Collection</h2>
          <LotusDivider className="mt-5" />
        </motion.div>
      </div>

      {books.map((book, i) => (
        <div key={book.slug}>
          {i > 0 && <Frieze className="bg-[#2a1c08]" />}
          <BookSection
            book={book}
            number={i + 1}
            reversed={i % 2 === 1}
            onPreview={(index) => setViewer({ book, index })}
          />
        </div>
      ))}

      <Frieze className="bg-[#2a1c08]" />
      <ClosingCta />

      {/* floating WhatsApp */}
      <a
        href={GENERAL_ENQUIRY}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp enquiry ${WHATSAPP_DISPLAY}`}
        className="group fixed bottom-6 right-6 z-50 flex items-center"
      >
        <span className="mr-3 hidden md:block bg-white text-[#2a1c08] text-sm font-semibold px-4 py-2 rounded-full shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
          Enquire on WhatsApp
        </span>
        <span className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.45)] group-hover:scale-110 transition-transform">
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          <FaWhatsapp size={30} className="relative" />
        </span>
      </a>

      {viewer && <PreviewViewer state={viewer} onClose={closeViewer} onChange={changeViewer} />}
    </div>
  );
};

export default Publications;
