import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import confetti from "canvas-confetti";

/* ─── Floating Petal Particles ─── */
const PETALS = ["🌸", "🌷", "🌹", "✿", "❀", "💮"];
function FallingPetals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="petal"
          style={{
            "--left": `${Math.random() * 100}%`,
            "--delay": `${Math.random() * 12}s`,
            "--duration": `${10 + Math.random() * 8}s`,
            fontSize: `${0.8 + Math.random() * 1}rem`,
          }}
        >
          {PETALS[i % PETALS.length]}
        </span>
      ))}
    </div>
  );
}

/* ─── Reusable Section Reveal Wrapper ─── */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Finale Celebration Component ─── */
function FinaleCelebration() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [showMakeLove, setShowMakeLove] = useState(false);

  useEffect(() => {
    if (isInView) {
      // Trigger confetti multiple times for a bigger celebration
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      // Show "Make Love" words after a small delay
      setTimeout(() => setShowMakeLove(true), 1000);

      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <div ref={ref} className="relative py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1, type: "spring" }}
      >
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        >
          <span className="text-6xl sm:text-7xl md:text-8xl">💗</span>
        </motion.div>

        <h2 className="mt-6 font-serif text-4xl font-black text-blush-700 sm:mt-8 sm:text-5xl md:text-6xl lg:text-7xl">
          I Love You Baby!
        </h2>
      </motion.div>

      <AnimatePresence>
        {showMakeLove && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.5
            }}
            className="mt-8 flex justify-center"
          >
            <span className="font-script text-4xl sm:text-5xl md:text-6xl bg-gradient-to-r from-blush-400 via-blush-600 to-blush-400 bg-clip-text text-transparent drop-shadow-sm animate-pulse-slow">
              "Make love"
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Photo Data (placeholders — swap with your own!) ─── */
const PHOTOS = [
  { src: "images/3.jpg", caption: "hiya naman picture dito heh 💕" },
  { src: "images/12.jpg", caption: "That one sunset ☀️" },
  { src: "images/7.jpg", caption: "Your smile >>> 🌸" },
  { src: "images/9.jpg", caption: "Adventures! 🗺️" },
  { src: "images/13.jpg", caption: "Golden hour glow ✨" },
  { src: "images/11.jpg", caption: "Forever & always 💗" },
];
const FAVORITES = [
  { src: "/images/22.jpg", label: "Roses", note: "paborito bulaklak baby" },
  { src: "/images/23.jpg", label: "Tulips", note: "tulips den daw paborito heh" },
  { src: "/images/27.jpg", label: "Empanada", note: "kain na raw sa UP dapat daw may repolyo ha" },
  { src: "/images/20.jpg", label: "Mangga", note: "manungkit na raw kami baby" },
  { src: "/images/25.jpg", label: "Lumpiang Togue", note: "sawsaw suka baby lutong" },
  { src: "/images/31.jpg", label: "Dogs", note: "prila naman daw ha" },
  { src: "/images/28.jpg", label: "Cream-O", note: "paborito naman daw biscuit baby" },
  { src: "/images/29.jpg", label: "Coke Zero", note: "sa 7-11 naman daw kaso ubos na" },
  { src: "/images/30.jpg", label: "Nagaraya Orange", note: "subo na raw tig apat" },


];

/* ─── Sa loob ng return ─── */
<div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4">
  {FAVORITES.map((fav, index) => (
    <Reveal key={index} delay={index * 0.1}>
      <div className="flex flex-col items-center bg-white/40 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 hover:scale-105 transition-transform">
        <img
          src={fav.src}  /* <--- DAPAT 'src' ITO, HINDI 'img' */
          alt={fav.label}
          className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl shadow-md mb-3"
          onError={(e) => { e.target.src = "https://placehold.co/400?text=Check+Path"; }}
        />
        <h4 className="font-serif font-bold text-blush-600 text-sm sm:text-base">{fav.label}</h4>
        <p className="text-[10px] sm:text-xs text-center text-warm-gray italic px-2">{fav.note}</p>
      </div>
    </Reveal>
  ))}
</div>
/* ─══════════════════════════════════════════════════════════════─ */
/*                          MAIN APP                               */
/* ─══════════════════════════════════════════════════════════════─ */
export default function App() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen w-full font-sans selection:bg-blush-200 selection:text-blush-800">
      <FallingPetals />

      {/* ════════════════ 1. HERO SECTION ════════════════ */}
      <section
        ref={heroRef}
        id="hero"
        className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 text-center sm:px-6 md:px-8"
      >
        {/* Parallax background blobs — scaled per breakpoint */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/4 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-blush-200/60 blur-[60px] sm:h-[320px] sm:w-[320px] sm:blur-[80px] md:h-[420px] md:w-[420px] md:blur-[100px]" />
          <div className="absolute right-0 top-1/2 h-[150px] w-[150px] rounded-full bg-blush-300/40 blur-[50px] sm:h-[220px] sm:w-[220px] sm:blur-[60px] md:h-[300px] md:w-[300px] md:blur-[80px]" />
          <div className="absolute bottom-0 left-0 h-[130px] w-[130px] rounded-full bg-blush-100/60 blur-[50px] sm:h-[180px] sm:w-[180px] sm:blur-[70px] md:h-[250px] md:w-[250px] md:blur-[90px]" />
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-3xl space-y-3 sm:space-y-5"
        >
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-blush-400 sm:text-xs sm:tracking-[0.3em] md:text-sm"
          >
            April 26, 2004 — a legend entered the chat
          </motion.p>

          {/* Hero Portrait with Glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.3,
              type: "spring",
              stiffness: 80 
            }}
            className="relative mx-auto mb-8 h-48 w-48 overflow-hidden rounded-2xl border-4 border-white shadow-[0_0_30px_rgba(248,73,122,0.3)] sm:h-64 sm:w-64 md:h-80 md:w-80"
          >
            <div className="absolute inset-0 animate-glow-pulse z-10 pointer-events-none rounded-2xl" />
            <img
              src="images/hero.jpg"
              alt="April"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
              onError={(e) => { e.target.src = "https://placehold.co/600x600?text=April+🌸"; }}
            />
          </motion.div>

          <h1 className="font-serif text-[2.5rem] leading-[1.1] font-black tracking-tight text-blush-700 sm:text-5xl md:text-7xl lg:text-8xl">
            Happy Belated
            <br />
            <span className="bg-gradient-to-r from-blush-500 via-rose-gold to-blush-400 bg-clip-text text-transparent">
              April!
            </span>{" "}
            <span className="inline-block animate-float text-[2rem] sm:text-[3rem] md:text-[4rem]">🌸</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mx-auto max-w-[280px] font-script text-base text-warm-gray sm:max-w-sm sm:text-lg md:max-w-md md:text-xl lg:text-2xl"
          >
            &quot;So nice, they named you after the month twice.&quot;
          </motion.p>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="absolute bottom-6 flex flex-col items-center gap-1.5 text-blush-300 sm:bottom-10 sm:gap-2"
        >
          <span className="text-[0.6rem] font-medium tracking-[0.2em] uppercase sm:text-xs sm:tracking-[0.25em]">Scroll down</span>
          <svg className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </section>



      {/* ════════════════ 3. FLOATING PHOTO GALLERY ════════════════ */}
      <section className="w-full px-0 py-14 sm:px-4 sm:py-20 md:py-28" id="gallery">
        <Reveal className="mb-8 px-4 text-center sm:mb-14">
          <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-blush-400 sm:text-xs sm:tracking-[0.25em]">
            Memories
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-blush-700 sm:mt-2 sm:text-3xl md:text-4xl">
            Our Little Gallery
          </h2>
        </Reveal>

        {/* Responsive grid gallery — all photos visible */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 sm:gap-6 md:gap-8 md:px-6">
          {PHOTOS.map((photo, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
                whileTap={{ scale: 0.97 }}
                className={`polaroid w-full ${i % 2 === 0 ? "rotate-1 sm:rotate-2" : "-rotate-1 sm:-rotate-2"
                  }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="aspect-[4/5] w-full rounded-sm object-cover"
                  loading="lazy"
                />
                <p className="absolute bottom-1.5 left-0 w-full text-center font-script text-[0.7rem] text-warm-gray sm:bottom-3 sm:text-sm md:text-base">
                  {photo.caption}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ════════════════ 4. HER FAVORITES ════════════════ */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 md:py-28" id="favorites">
        <Reveal className="mb-8 text-center sm:mb-14">
          <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-blush-400 sm:text-xs sm:tracking-[0.25em]">
            Things She Loves
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-blush-700 sm:mt-2 sm:text-3xl md:text-4xl">
            April&apos;s Top Favorites
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:gap-6 lg:gap-8">
          {FAVORITES.map((fav, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="glass-card flex flex-col items-center p-4 text-center transition-shadow hover:shadow-lg sm:p-5 md:p-7"
              >
                {/* Dito ilalagay ang Photo imbes na Emoji */}
                <div className="mb-3 overflow-hidden rounded-xl shadow-inner">
                  <img
                    src={fav.src}
                    alt={fav.label}
                    className="h-24 w-24 object-cover sm:h-32 sm:w-32 md:h-40 md:w-40"
                    onError={(e) => { e.target.src = "https://placehold.co/200?text=Image+Not+Found"; }}
                  />
                </div>

                <h3 className="font-serif text-sm font-bold text-blush-600 sm:text-base md:text-lg">
                  {fav.label}
                </h3>
                <p className="mt-1 text-[0.65rem] leading-relaxed text-warm-gray sm:mt-1.5 sm:text-xs md:text-sm">
                  {fav.note}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>
      {/* ════════════════ 5. VIDEO SECTION ════════════════ */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 md:py-28" id="video">
        <Reveal className="mb-8 text-center sm:mb-14">
          <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-blush-400 sm:text-xs sm:tracking-[0.25em]">
            A Special Memory
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-blush-700 sm:mt-2 sm:text-3xl md:text-4xl">
            Press Play 🎬
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="video-wrapper">
            {/* Replace the src below with your actual video file or YouTube embed */}
            <video
              className="w-full aspect-[9/16] max-h-[70vh] rounded-[0.9rem] bg-black object-contain sm:rounded-[1.2rem] md:rounded-[1.4rem]"
              controls
              playsInline
              poster="https://placehold.co/720x1280/ffc2d4/851c3c?text=pindot+mo+raw+baby"
            >
              <source src="/videos/20.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="mt-4 text-center font-script text-base text-warm-gray sm:mt-6 sm:text-lg">
            flowers to youuuu!!! 💖🌸✨
          </p>
        </Reveal>
      </section>

      {/* ════════════════ 6. THE LEGEND — 2003 ════════════════ */}
      <section className="flex flex-col items-center px-4 py-16 sm:px-6 sm:py-24 md:py-32" id="legend">
        <Reveal>
          <motion.div
            animate={{ rotate: [0, 3, -3, 0] }}
            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
            className="animate-glow-pulse relative flex h-48 w-48 flex-col items-center justify-center rounded-full bg-gradient-to-br from-blush-500 via-blush-400 to-rose-gold text-white shadow-2xl sm:h-64 sm:w-64 md:h-80 md:w-80"
          >
            {/* Decorative ring */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-white/30" />
            <motion.p
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="text-5xl font-black sm:text-6xl md:text-7xl"
            >
              2004
            </motion.p>
            <p className="mt-1.5 text-[0.6rem] font-semibold tracking-[0.25em] uppercase opacity-90 sm:mt-2 sm:text-xs sm:tracking-[0.35em] md:text-sm">
              A Legend Was Born
            </p>
          </motion.div>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 text-center sm:mt-10">
          <p className="max-w-[280px] font-script text-base text-warm-gray sm:max-w-sm sm:text-lg md:text-xl">
            The world was simply not ready for you.
            <br />
            But here you are — <strong className="text-blush-600">unstoppable</strong>.
          </p>
        </Reveal>
      </section>

      {/* ════════════════ 7. DOG TAX INTERLUDE ════════════════ */}
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <Reveal>
          <div className="glass-card flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:gap-6 sm:p-8 sm:text-left md:gap-8">
            {/* Pinalitan ang <span>🐶</span> ng <img> tag */}
            <img
              src="/images/21.jpg"
              alt="Dog tax"
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover rounded-full border-4 border-white shadow-lg"
            />
            <div>
              <h3 className="font-serif text-lg font-bold text-blush-600 sm:text-xl md:text-2xl">
                Mandatory Dog Tax
              </h3>
              {/* Maaari ka ring magdagdag ng maliit na text dito kung gusto mo */}
              <p className="text-xs text-warm-gray mt-1 uppercase tracking-wider">Approved by April 🐾</p>

              <p className="mt-1.5 text-xs leading-relaxed text-warm-gray sm:mt-2 sm:text-sm md:text-base">
                You love dogs. I love that you love dogs.
                If reincarnation is real, I hope I come back as your pet
                para raw alisan mo na ako ng garapata hindi na balakubak
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ════════════════ 8. FINAL LOVE LETTER ════════════════ */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28 md:py-36" id="finale">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush-200/50 blur-[80px] sm:h-[400px] sm:w-[400px] sm:blur-[100px] md:h-[500px] md:w-[500px] md:blur-[120px]" />
        </div>

        <div className="mx-auto max-w-md text-center sm:max-w-lg">
          <FinaleCelebration />
        </div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="px-4 pb-8 pt-4 text-center text-[0.6rem] text-blush-300 sm:pb-10 sm:pt-6 sm:text-xs">
        <p>© {new Date().getFullYear()} — An April Appreciation Website™</p>
        <p className="mt-1 opacity-60">Efficiency: 100% · Belated-ness: Also 100%</p>
      </footer>
    </div>
  );
}