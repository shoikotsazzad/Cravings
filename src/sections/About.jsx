import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SITE, HIGHLIGHTS } from "../constants/data";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 px-4 md:px-6 bg-cream-dark">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* LEFT — single photo, hidden on mobile */}
        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/restaurant-interior.jpg"
            alt="Cravings Cafe interior"
            className="w-full h-[480px] object-cover rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* RIGHT — text content, centered on mobile */}
        <motion.div
          className="text-center lg:text-left"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          {/* Eyebrow */}
          <p className="font-sans text-xs uppercase tracking-widest text-gold font-semibold mb-3">
            About Us
          </p>

          {/* Headline */}
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-brown leading-snug mb-5">
            A Taste of Home,<br />With Every Cup
          </h2>

          {/* First paragraph — hidden on mobile */}
          <p className="hidden md:block font-sans text-body/80 text-base leading-relaxed mb-4">
            Opened in 2021 on the banks of Lake View Road, Cravings was born from a simple belief —
            that great food and exceptional coffee should be accessible to everyone. Chef-crafted
            dishes, freshly brewed specialty coffees, and a cosy atmosphere make Cravings the go-to
            destination in Madaripur.
          </p>

          <p className="font-sans text-body/80 text-base leading-relaxed mb-8">
            Whether you're here for a quiet morning latte, a vibrant weekend brunch with friends, or
            live acoustic music on a Friday evening — there's always something to look forward to at
            Cravings.
          </p>

          {/* Highlights pills */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center lg:justify-start">
            {HIGHLIGHTS.map((h) => (
              <span
                key={h}
                className="font-sans text-xs text-teal border border-teal/30 rounded-full px-4 py-1.5 font-medium"
                style={{ backgroundColor: 'rgba(13, 94, 94, 0.08)' }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <div className="flex">
              {[1, 2, 3, 4].map((s) => (
                <Star key={s} size={16} className="text-gold fill-gold" />
              ))}
              <Star size={16} className="text-gold fill-gold/40" />
            </div>
            <span className="font-sans text-sm text-body/70">
              {SITE.rating} · {SITE.reviewCount} reviews on Google
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
