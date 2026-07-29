import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section-anchor relative px-6 md:px-[5vw] py-32 md:py-48">
      <div className="mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-mono-label mb-8"
          style={{ color: "var(--mist)" }}
        >
          01 — Overview
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold leading-[1] tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "var(--pearl)" }}
        >
          A Premier
          <br />
          Marina Community
        </motion.h2>

        <div className="horizon-line my-12 md:my-16" />

        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-2"
          >
            <p className="text-lg md:text-xl" style={{ color: "var(--pearl)", lineHeight: 1.6 }}>
              Nestled along the serene waters of Hawaii Kai, The Esplanade offers unprecedented
              resort-style living with private marina access, lush tropical grounds, and world-class
              amenities designed for peace, privacy, and community.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="flex flex-col gap-6"
          >
            {[
              { k: "Marina Access", v: "Private dockage & ocean entry" },
              { k: "Grounds", v: "Lush tropical landscaping" },
              { k: "Lifestyle", v: "Resort amenities, year-round" },
            ].map((item) => (
              <div key={item.k} className="border-l border-white/15 pl-4">
                <p className="font-mono-label mb-1" style={{ color: "var(--mist)" }}>{item.k}</p>
                <p className="text-base" style={{ color: "var(--pearl)" }}>{item.v}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}