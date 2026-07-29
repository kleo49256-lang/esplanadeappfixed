import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Overview", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reservations", href: "#reservations" },
  { label: "Resident Hub", href: "#portal" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`glass-strong flex items-center gap-2 rounded-full pl-5 pr-2 py-2 transition-all duration-500 ${
          scrolled ? "shadow-2xl shadow-black/40 scale-[0.98]" : "scale-100"
        }`}
        style={{ borderRadius: 9999 }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          className="font-display text-[0.8rem] font-semibold tracking-[0.18em] text-pearl whitespace-nowrap pr-3"
          style={{ color: "var(--pearl)" }}
        >
          THE ESPLANADE
        </a>

        <span className="hidden lg:flex items-center gap-1 mx-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="font-mono-label text-mist hover:text-pearl px-3 py-2 rounded-full transition-colors duration-300"
              style={{ color: "var(--mist)" }}
            >
              <span className="group-hover:text-white">{link.label}</span>
            </button>
          ))}
        </span>

        <button
          onClick={() => handleNav("#portal")}
          className="shimmer-btn hidden md:inline-flex items-center rounded-full bg-white px-5 py-2.5 font-mono-label font-semibold text-black hover:bg-white/90 transition-colors"
          style={{ borderRadius: 9999 }}
        >
          Resident Login
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-pearl"
          style={{ color: "var(--pearl)" }}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1">
            <span className={`block h-0.5 w-4 bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-4 bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-20 left-4 right-4 glass-strong rounded-3xl p-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="font-mono-label text-left text-mist hover:text-pearl px-4 py-3 rounded-2xl hover:bg-white/5 transition-colors"
              style={{ color: "var(--mist)" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("#portal")}
            className="mt-2 rounded-2xl bg-white px-4 py-3 font-mono-label font-semibold text-black"
          >
            Resident Login
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}