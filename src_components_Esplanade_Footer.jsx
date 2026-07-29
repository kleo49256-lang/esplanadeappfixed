import React from "react";

export default function Footer() {
  return (
    <footer className="px-6 md:px-[5vw] pt-20 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.04em]" style={{ color: "var(--pearl)" }}>
              THE ESPLANADE
            </p>
            <p className="font-mono-label mt-2" style={{ color: "var(--mist)" }}>
              Hawaii Kai · Honolulu, Hawaii
            </p>
          </div>
          <div className="flex flex-wrap gap-6">
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "House Rules", href: "#portal" },
              { label: "Resident Login", href: "#portal" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-mono-label text-mist hover:text-pearl transition-colors"
                style={{ color: "var(--mist)" }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="horizon-line mb-8" />

        <p className="text-sm text-center md:text-left" style={{ color: "var(--mist)" }}>
          © The Esplanade Association of Apartment Owners. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}