import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Send } from "lucide-react";

const AMENITY_OPTIONS = [
  "Poolfront BBQ Area",
  "Tennis Court",
  "Clubhouse / Party Room",
];

const EMPTY = {
  name: "",
  unit: "",
  email: "",
  amenity: "",
  datetime: "",
  notes: "",
};

export default function Reservations() {
  const [form, setForm] = useState(EMPTY);
  const [active, setActive] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const fieldClass = (name) => {
    const isActive = active === name;
    const hasVal = form[name];
    return `transition-opacity duration-300 ${isActive || hasVal ? "opacity-100" : "opacity-40"}`;
  };

  return (
    <section id="reservations" className="section-anchor relative px-6 md:px-[5vw] py-32 md:py-48">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-mono-label mb-6"
            style={{ color: "var(--mist)" }}
          >
            03 — Reservations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold leading-[1] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", color: "var(--pearl)" }}
          >
            Amenity Reservations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base md:text-lg"
            style={{ color: "var(--mist)", lineHeight: 1.6 }}
          >
            Select an amenity below to submit a booking request directly to the Resident Manager.
          </motion.p>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl p-7 md:p-10 space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className={fieldClass("name")}>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                    Resident Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onFocus={() => setActive("name")}
                    onBlur={() => setActive(null)}
                    onChange={(e) => update("name", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
                <div className={fieldClass("unit")}>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                    Unit / Apartment #
                  </label>
                  <input
                    required
                    type="text"
                    value={form.unit}
                    onFocus={() => setActive("unit")}
                    onBlur={() => setActive(null)}
                    onChange={(e) => update("unit", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
              </div>

              <div className={fieldClass("email")}>
                <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onFocus={() => setActive("email")}
                  onBlur={() => setActive(null)}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors"
                  style={{ color: "var(--pearl)" }}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className={fieldClass("amenity")}>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                    Select Amenity
                  </label>
                  <select
                    required
                    value={form.amenity}
                    onFocus={() => setActive("amenity")}
                    onBlur={() => setActive(null)}
                    onChange={(e) => update("amenity", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors appearance-none"
                    style={{ color: "var(--pearl)" }}
                  >
                    <option value="" style={{ color: "#000" }}>Select an amenity…</option>
                    {AMENITY_OPTIONS.map((o) => (
                      <option key={o} value={o} style={{ color: "#000" }}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className={fieldClass("datetime")}>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                    Requested Date & Time
                  </label>
                  <input
                    required
                    type="datetime-local"
                    value={form.datetime}
                    onFocus={() => setActive("datetime")}
                    onBlur={() => setActive(null)}
                    onChange={(e) => update("datetime", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
              </div>

              <div className={fieldClass("notes")}>
                <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>
                  Special Notes / Guest Count
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onFocus={() => setActive("notes")}
                  onBlur={() => setActive(null)}
                  onChange={(e) => update("notes", e.target.value)}
                  className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none text-pearl transition-colors resize-none"
                  style={{ color: "var(--pearl)" }}
                />
              </div>

              <button
                type="submit"
                className="shimmer-btn w-full rounded-full bg-white py-4 font-mono-label font-semibold text-black hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
              >
                Submit Request to Management <Send className="h-4 w-4" />
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-3xl p-12 md:p-16 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 16 }}
                className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white"
              >
                <Check className="h-7 w-7 text-black" />
              </motion.div>
              <h3
                className="font-display font-semibold mb-3 tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: "var(--pearl)" }}
              >
                Request Sent!
              </h3>
              <p className="max-w-md mx-auto text-base md:text-lg" style={{ color: "var(--mist)", lineHeight: 1.6 }}>
                Management will review your date and confirm via email within 24 hours.
              </p>
              <p className="font-mono-label mt-6" style={{ color: "var(--mist)" }}>
                Your sanctuary awaits confirmation.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}