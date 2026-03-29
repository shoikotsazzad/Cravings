import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../components/Button";

const slides = [
  {
    id: 1,
    bg: "/Banner.jpg",
    overlay: "bg-teal/60",
    headline: "Let's Start Making\nMemories Together",
    sub: "Est. 2021 · Lake View Rd, Madaripur",
    cta: { label: "Explore Our Menu", href: "/menu" },
  },
  {
    id: 2,
    bg: "/Banner.jpg",
    overlay: "bg-teal/60",
    headline: "A Cosy Corner\nFor Every Craving",
    sub: "Great coffee. Bold flavours. Warm vibes.",
    cta: { label: "Reserve a Table", href: "tel:01937117782" },
  },
  {
    id: 3,
    bg: "/Banner.jpg",
    overlay: "bg-teal/60",
    headline: "Crafted With Care,\nServed With Heart",
    sub: "Halal food · Outdoor seating · Live music every Friday",
    cta: { label: "See What's On", href: "/#happenings" },
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  // Auto-advance only on desktop (md+)
  useEffect(() => {
    const timer = setInterval(() => {
      if (window.innerWidth >= 768) {
        setActive((i) => (i + 1) % slides.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setActive((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setActive((i) => (i + 1) % slides.length);

  return (
    <section className="relative h-screen min-h-[620px] overflow-hidden bg-teal">
      {/* Slides */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          {/* Background */}
          <img src={slide.bg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className={`absolute inset-0 ${slide.overlay}`} />

          {/* Content */}
          {idx === active && (
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
              <motion.img
                src="/logo.jpg"
                alt="Cravings"
                className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-contain rounded-full mb-4 md:mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.h1
                className="font-serif text-cream text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 whitespace-pre-line"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                {slide.headline}
              </motion.h1>
              <motion.p
                className="font-sans text-cream/80 text-sm md:text-lg mb-8 max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                {slide.sub}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Button variant="primary" href={slide.cta.href}>
                  {slide.cta.label}
                </Button>
              </motion.div>
            </div>
          )}
        </div>
      ))}

      {/* Arrows — desktop only */}
      <button
        onClick={prev}
        className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 z-20 text-cream/70 hover:text-gold transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={36} />
      </button>
      <button
        onClick={next}
        className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 z-20 text-cream/70 hover:text-gold transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={36} />
      </button>

      {/* Dot navigation — desktop only */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`rounded-full transition-all duration-300 ${
              idx === active ? "w-6 h-2.5 bg-gold" : "w-2.5 h-2.5 bg-cream/40 hover:bg-cream/70"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint — desktop only */}
      <motion.div
        className="hidden md:block absolute bottom-20 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
      >
        <div className="w-px h-10 bg-cream/40 mx-auto" />
      </motion.div>
    </section>
  );
}
