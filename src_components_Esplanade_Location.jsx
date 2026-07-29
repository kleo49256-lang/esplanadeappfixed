import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Users, Send } from "lucide-react";
import { Image } from "@/components/ui/image";

const DETAILS = [
  { icon: MapPin, label: "Address", value: "500 Lunalilo Home Rd, Honolulu, HI 96825" },
  { icon: Phone, label: "Phone", value: "(808) 395-8155" },
  { icon: Mail, label: "Email", value: "theesplanadeadmin@hawaiiantel.net" },
  { icon: Users, label: "Management", value: "Resident Manager & Security Office" },
];

const AERIAL_IMG = "https://theesplanadehk.com/wp-content/uploads/2023/08/The-Esplanade-2.png";

export default function Location() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="location" className="section-anchor relative px-6 md:px-[5vw] py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-mono-label mb-6"
            style={{ color: "var(--mist)" }}
          >
            05 — Location
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold leading-[1] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "var(--pearl)" }}
          >
            Visit & Connect
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: details + map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {DETAILS.map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.label} className="border-l border-white/15 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="h-4 w-4" style={{ color: "var(--mist)" }} />
                      <p className="font-mono-label" style={{ color: "var(--mist)" }}>{d.label}</p>
                    </div>
                    <p className="text-base" style={{ color: "var(--pearl)" }}>{d.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 aspect-[4/3]">
              <Image
                src={AERIAL_IMG}
                alt="Aerial top-down view of Lunalilo Home Road waterfront showing marina docks and tropical landscaping"
                fittingType="fill"
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10]/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="font-mono-label" style={{ color: "var(--mist)" }}>Hawaii Kai Marina</p>
                  <p className="text-sm" style={{ color: "var(--pearl)" }}>500 Lunalilo Home Rd</p>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Esplanade+500+Lunalilo+Home+Rd+Honolulu+HI+96825"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label rounded-full border border-white/30 px-4 py-2 text-pearl hover:bg-white/10 transition-colors"
                  style={{ color: "var(--pearl)" }}
                >
                  Open Map →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: inquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="glass-strong rounded-3xl p-7 md:p-10"
          >
            {!sent ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <p className="font-mono-label" style={{ color: "var(--mist)" }}>General Inquiry</p>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>Name</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none transition-colors"
                      style={{ color: "var(--pearl)" }}
                    />
                  </div>
                  <div>
                    <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none transition-colors"
                      style={{ color: "var(--pearl)" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>Email</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
                <div>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>Subject</label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
                <div>
                  <label className="font-mono-label block mb-2" style={{ color: "var(--mist)" }}>Message</label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 focus:border-white pb-2 outline-none resize-none transition-colors"
                    style={{ color: "var(--pearl)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="shimmer-btn w-full rounded-full bg-white py-4 font-mono-label font-semibold text-black inline-flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"
                >
                  Send Inquiry <Send className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <h3
                  className="font-display font-semibold mb-3 tracking-[-0.02em]"
                  style={{ fontSize: "1.75rem", color: "var(--pearl)" }}
                >
                  Inquiry Sent
                </h3>
                <p style={{ color: "var(--mist)", lineHeight: 1.6 }}>
                  Thank you for reaching out. The Resident Manager's office will respond shortly.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}