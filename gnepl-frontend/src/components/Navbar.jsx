import React, { useState } from "react";

const NAV_ITEMS = [
  { label: "About Us", hasDropdown: true },
  { label: "Solutions", hasDropdown: true },
  { label: "Technology", hasDropdown: true },
  { label: "Data & Insights", hasDropdown: true },
  { label: "Sustainability Impact", hasDropdown: true },
  { label: "About GPIL", hasDropdown: true },
];

export default function Navbar({ transparent = true }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 ${
        transparent ? "bg-transparent" : "bg-brand-dark"
      }`}
    >
      <nav className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo */}
        <a
          href="#home"
          className="bg-brand-mint text-brand-dark font-extrabold text-lg px-5 py-2.5 rounded-md tracking-wide"
        >
          LOGO
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <button className="flex items-center gap-1 text-white/90 text-sm font-medium px-4 py-2.5 rounded-md bg-black/40 hover:bg-black/60 transition-colors mx-0.5">
                {item.label}
                {item.hasDropdown && (
                  <svg
                    className="w-3 h-3 text-brand-mint"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-brand-mint text-brand-dark font-semibold text-sm px-6 py-2.5 rounded-md hover:bg-brand-mintdark transition-colors"
        >
          Build with US
        </a>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden bg-brand-dark/95 px-6 pb-4">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button className="w-full text-left text-white/90 text-sm font-medium px-4 py-3 rounded-md bg-black/40">
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="block text-center mt-3 bg-brand-mint text-brand-dark font-semibold text-sm px-6 py-3 rounded-md"
          >
            Build with US
          </a>
        </div>
      )}
    </header>
  );
}
