import { motion } from "framer-motion";
import Button from "../components/Button";
import { SITE } from "../constants/data";

export default function Reservation() {
  return (
    <section id="reservation" className="relative py-20 md:py-28 px-4 md:px-6 overflow-hidden bg-teal">
      {/* Banner as subtle texture overlay */}
      <img
        src="/Banner.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-sans text-xs uppercase tracking-widest text-gold font-semibold mb-4">
            Make a Reservation
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-cream leading-snug mb-4">
            Join Us for Something<br />Memorable
          </h2>
          <p className="font-sans text-cream/80 text-base mb-10 max-w-md mx-auto">
            Call us or send an email to reserve your table. Walk-ins are welcome,
            but a reservation ensures the best experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href={`tel:${SITE.phone}`}>
              📞 &nbsp;Call to Reserve
            </Button>
            <Button variant="outline" href={`mailto:${SITE.email}`}>
              ✉️ &nbsp;Email Us
            </Button>
          </div>

          <p className="font-sans text-cream/50 text-xs mt-8">
            {SITE.phone} · {SITE.email}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
