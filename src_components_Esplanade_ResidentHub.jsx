import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Car, Users, Wrench, X, Download, MapPin, Phone, Mail } from "lucide-react";
import { viewHouseRulesPdf, openMap, emailBoardUpdates, emailMaintenanceRequest } from "./residentHubActions";

const TILES = [
  {
    id: "rules",
    title: "House Rules & Guidelines",
    desc: "Community bylaws, quiet hours, and residential conduct standards.",
    icon: FileText,
    action: "View PDF",
  },
  {
    id: "parking",
    title: "Guest Parking Info & Map",
    desc: "Designated visitor stalls, permits, and the marina-side lot map.",
    icon: Car,
    action: "Open Map",
  },
  {
    id: "board",
    title: "Board Meeting Updates",
    desc: "Agendas, minutes, and upcoming Association of Apartment Owners meetings.",
    icon: Users,
    action: "Read Updates",
  },
  {
    id: "maintenance",
    title: "Maintenance Request Form",
    desc: "Submit a work order directly to the Resident Manager and security office.",
    icon: Wrench,
    action: "Submit Request",
  },
];

export default function ResidentHub() {
  const [openTile, setOpenTile] = useState(null);
  const active = TILES.find((t) => t.id === openTile);

  const handleAction = (id) => {
    if (id === "rules") viewHouseRulesPdf();
    else if (id === "parking") openMap();
    else if (id === "board") emailBoardUpdates();
    else if (id === "maintenance") emailMaintenanceRequest();
    setOpenTile(null);
  };

  return (
    <section id="portal" className="section-anchor relative px-6 md:px-[5vw] py-32 md:py-48">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-mono-label mb-6"
            style={{ color: "var(--mist)" }}
          >
            04 — Resident Hub
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold leading-[1] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)", color: "var(--pearl)" }}
          >
            Resident & Guest Portal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-xl mx-auto text-base md:text-lg"
            style={{ color: "var(--mist)", lineHeight: 1.6 }}
          >
            Quick access to essential community guidelines, documents, and management contacts.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6"
        >
          {TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.id}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
                }}
                onClick={() => setOpenTile(tile.id)}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#14181F] p-7 text-left transition-all duration-500 hover:border-white/25"
                style={{ boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5" style={{ color: "var(--pearl)" }} />
                  </div>
                  <h3
                    className="font-display font-semibold mb-2 tracking-[-0.02em]"
                    style={{ fontSize: "1.25rem", color: "var(--pearl)" }}
                  >
                    {tile.title}
                  </h3>
                  <p className="text-sm mb-6" style={{ color: "var(--mist)", lineHeight: 1.5 }}>
                    {tile.desc}
                  </p>
                  <span className="font-mono-label inline-flex items-center gap-1.5" style={{ color: "var(--pearl)" }}>
                    {tile.action} →
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenTile(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative w-full max-w-lg rounded-3xl p-8 md:p-10"
            >
              <button
                onClick={() => setOpenTile(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-pearl hover:bg-white/10"
                style={{ color: "var(--pearl)" }}
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
              <active.icon className="h-8 w-8 mb-5" style={{ color: "var(--pearl)" }} />
              <h3
                className="font-display font-semibold mb-3 tracking-[-0.02em]"
                style={{ fontSize: "1.75rem", color: "var(--pearl)" }}
              >
                {active.title}
              </h3>
              <p className="mb-6" style={{ color: "var(--mist)", lineHeight: 1.6 }}>
                {active.desc}
              </p>
              <div className="space-y-3 mb-8">
                {active.id === "parking" && (
                  <div className="flex items-start gap-2 text-sm" style={{ color: "var(--mist)" }}>
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Marina-side visitor lot — 12 stalls, permit required after 8 PM.
                  </div>
                )}
                {active.id === "board" && (
                  <div className="text-sm" style={{ color: "var(--mist)" }}>
                    Next meeting: second Tuesday of the month, 6:30 PM at the Clubhouse.
                  </div>
                )}
                {active.id === "maintenance" && (
                  <div className="space-y-2 text-sm" style={{ color: "var(--mist)" }}>
                    <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> (808) 395-8155</div>
                    <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> theesplanadeadmin@hawaiiantel.net</div>
                  </div>
                )}
                {active.id === "rules" && (
                  <div className="text-sm" style={{ color: "var(--mist)" }}>
                    Download the full PDF handbook covering bylaws, quiet hours, and marina conduct.
                  </div>
                )}
              </div>
              <button
                onClick={() => handleAction(active.id)}
                className="shimmer-btn w-full rounded-full bg-white py-3.5 font-mono-label font-semibold text-black inline-flex items-center justify-center gap-2"
              >
                {active.id === "rules" ? <Download className="h-4 w-4" /> : null}
                {active.action}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}