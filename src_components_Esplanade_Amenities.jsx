import React from "react";
import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { ArrowUpRight } from "lucide-react";

const AMENITIES = [
  {
    title: "Resort Pool & Heated Jacuzzi",
    desc: "Relax in our tropical courtyard pool, heated jet spa, and expansive sun deck area.",
    img: "https://hawaiicondosource.com/wp-content/uploads/Condos/The_Esplanade/The_Esplanade_-_Pool.jpg",
    alt: "The Esplanade resort pool and heated jacuzzi in the tropical courtyard",
  },
  {
    title: "Private Marina & Boat Slips",
    desc: "Direct marina access with boat slips, kayak storage, and scenic waterfront views.",
    img: "https://hawaiicondosource.com/wp-content/uploads/Condos/The_Esplanade/The_Esplanade_-_Featured.jpg",
    alt: "The Esplanade building complex along the Hawaii Kai marina",
  },
  {
    title: "Sports & Fitness Center",
    desc: "Tennis courts, pickleball setup, and fully equipped fitness facility.",
    img: "https://theesplanadehk.com/wp-content/uploads/2023/08/IMG_3523-002-scaled.jpg",
    alt: "The Esplanade tennis, pickleball and fitness facilities",
  },
  {
    title: "Poolfront BBQ & Pavilion Area",
    desc: "Covered barbecue pavilions with gas grills and dining areas located right by the pool.",
    img: "https://hawaiicondosource.com/wp-content/uploads/Condos/The_Esplanade/The_Esplanade_-_Pool.jpg",
    alt: "The Esplanade poolfront BBQ pavilion and barbecue grill area",
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="section-anchor relative px-6 md:px-[5vw] py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-24">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-mono-label mb-6"
              style={{ color: "var(--mist)" }}
            >
              02 — Amenities
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold leading-[1] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "var(--pearl)" }}
            >
              World-Class
              <br />
              Facilities
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-sm text-base md:text-lg"
            style={{ color: "var(--mist)", lineHeight: 1.6 }}
          >
            Every detail curated for an effortless resort lifestyle on the water.
          </motion.p>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 list-none p-0"
        >
          {AMENITIES.map((a, i) => (
            <motion.li
              key={a.title}
              variants={{
                hidden: { opacity: 0, x: 60 },
                show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#14181F] aspect-[4/5] md:aspect-[5/6]"
            >
              <Image
                src={a.img}
                alt={a.alt}
                fittingType="fill"
                className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-[#0A0C10]/30 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-9">
                <p className="font-mono-label mb-3" style={{ color: "var(--mist)" }}>
                  0{i + 1}
                </p>
                <h3
                  className="font-display font-semibold tracking-[-0.02em] mb-2 transition-transform duration-500 group-hover:-translate-y-5"
                  style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)", color: "var(--pearl)" }}
                >
                  {a.title}
                </h3>
                <p
                  className="max-w-md text-sm md:text-base opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0"
                  style={{ color: "var(--mist)", lineHeight: 1.55 }}
                >
                  {a.desc}
                </p>
                <button
                  onClick={() => {
                    const el = document.querySelector("#reservations");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 font-mono-label text-pearl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ color: "var(--pearl)" }}
                >
                  View Details <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}