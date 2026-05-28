import { useState } from "react";

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_24_4415)">
        <path
          d="M0.796998 3.8305L6.86395 9.89745L12.9309 3.8305"
          stroke="#E9F4F9"
          strokeWidth="1.144"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_24_4415">
          <rect width="13.728" height="13.728" fill="white" transform="translate(6.00068e-07 13.728) rotate(-90)" />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-6">
      {/* Desktop nav */}
      <nav
        className="hidden md:flex items-center justify-between gap-10 px-3 py-3 rounded-xl"
        style={{
          background: "rgba(47, 47, 47, 0.70)",
          backdropFilter: "blur(7.5px)",
          WebkitBackdropFilter: "blur(7.5px)",
          width: "min(716px, 100%)",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          className="font-archivo font-medium text-2xl leading-tight shrink-0"
          style={{ color: "#E9F4F9" }}
        >
          N7
        </a>

        {/* Nav links */}
        <div className="flex items-center gap-5">
          <button
            className="flex items-center gap-1 text-[12px] uppercase tracking-wide hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
          >
            Solutions
            <ChevronIcon />
          </button>
          <button
            className="flex items-center gap-1 text-[12px] uppercase tracking-wide hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
          >
            Resources
            <ChevronIcon />
          </button>
          <a
            href="#"
            className="text-[12px] uppercase tracking-wide hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
          >
            About Us
          </a>
        </div>

        {/* CTA */}
        <a
          href="#"
          className="text-[12px] uppercase tracking-wide px-9 py-1.5 rounded-md border transition-all hover:bg-white/10 whitespace-nowrap"
          style={{
            fontFamily: "'Chivo Mono', monospace",
            color: "#E9F4F9",
            borderColor: "#E9F4F9",
          }}
        >
          Request Demo
        </a>
      </nav>

      {/* Mobile nav */}
      <nav
        className="flex md:hidden items-center justify-between w-full px-5 py-3 rounded-xl"
        style={{
          background: "rgba(47, 47, 47, 0.70)",
          backdropFilter: "blur(7.5px)",
          WebkitBackdropFilter: "blur(7.5px)",
        }}
      >
        <a
          href="/"
          className="font-medium text-2xl leading-tight"
          style={{ fontFamily: "'Archivo', sans-serif", color: "#E9F4F9" }}
        >
          N7
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1.5 p-1"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
            style={{ background: "#E9F4F9" }}
          />
          <span
            className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
            style={{ background: "#E9F4F9" }}
          />
          <span
            className={`block w-5 h-0.5 transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
            style={{ background: "#E9F4F9" }}
          />
        </button>
      </nav>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div
          className="absolute top-full left-4 right-4 mt-2 rounded-xl px-5 py-4 flex flex-col gap-4 md:hidden"
          style={{
            background: "rgba(47, 47, 47, 0.95)",
            backdropFilter: "blur(7.5px)",
            WebkitBackdropFilter: "blur(7.5px)",
          }}
        >
          <button
            className="flex items-center gap-1 text-[12px] uppercase tracking-wide text-left hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
          >
            Solutions <ChevronIcon />
          </button>
          <button
            className="flex items-center gap-1 text-[12px] uppercase tracking-wide text-left hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
          >
            Resources <ChevronIcon />
          </button>
          <a
            href="#"
            className="text-[12px] uppercase tracking-wide hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Chivo Mono', monospace", color: "#E9F4F9" }}
            onClick={() => setMobileOpen(false)}
          >
            About Us
          </a>
          <a
            href="#"
            className="text-[12px] uppercase tracking-wide px-6 py-2 rounded-md border text-center transition-all hover:bg-white/10"
            style={{
              fontFamily: "'Chivo Mono', monospace",
              color: "#E9F4F9",
              borderColor: "#E9F4F9",
            }}
            onClick={() => setMobileOpen(false)}
          >
            Request Demo
          </a>
        </div>
      )}
    </header>
  );
}
