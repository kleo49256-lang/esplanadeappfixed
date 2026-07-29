import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";

const HERO_IMG = "https://theesplanadehk.com/wp-content/uploads/2023/08/The-Esplanade-2.png";

export default function Hero() {
  const { scrollYProgress } = useScroll({ target: null, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image
          src={HERO_IMG}
          alt="Aerial view of The Esplanade docks at Hawaii Kai marina at sunset"
          fittingType="fill"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C10]/40 via-[#0A0C10]/30 to-[#0A0C10]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-transparent to-[#0A0C10]/60" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-mono-label mb-6"
          style={{ color: "var(--mist)" }}
        >
          Hawaii Kai · Honolulu, Hawaii
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold leading-[0.95] tracking-[-0.04em]"
          style={{ fontSize: "clamp(3rem, 10vw, 10rem)", color: "var(--pearl)" }}
        >
          THE ESPLANADE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-6 max-w-xl text-lg md:text-2xl"
          style={{ color: "var(--pearl)", lineHeight: 1.4 }}
        >
          Resort-Style Waterfront Living in Hawaii Kai
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => scrollTo("#amenities")}
            className="shimmer-btn rounded-full bg-white px-8 py-4 font-mono-label font-semibold text-black hover:bg-white/90 transition-colors"
          >
            Explore Amenities
          </button>
          <button
            onClick={() => scrollTo("#reservations")}
            className="rounded-full border border-white/30 px-8 py-4 font-mono-label font-semibold text-pearl backdrop-blur-md hover:bg-white/10 transition-colors"
            style={{ color: "var(--pearl)" }}
          >
            Book Amenity
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono-label" style={{ color: "var(--mist)" }}>Scroll</span>
          <div className="h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}