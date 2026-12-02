"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ICONS = {
  home: <path d="M4 10.5 12 4l8 6.5V20H4z" />,
  guides: (
    <>
      <path d="M7 4h7l4 4v12H7z" />
      <path d="M14 4v4h4" />
    </>
  ),
  codes: <path d="M12 3l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V6z" />,
  checker: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4-4" />
    </>
  ),
  templates: (
    <>
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M5 15V5h10" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  analyze: (
    <>
      <path d="M12 15V4M8 8l4-4 4 4" />
      <path d="M5 15v4h14v-4" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      className="nav-icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const NAV = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/guides", label: "Guides", icon: "guides" },
  { href: "/denial-codes", label: "Denial Codes", icon: "codes" },
  { href: "/fair-price", label: "Medicare Rates", icon: "checker" },
  { href: "/templates", label: "Templates", icon: "templates" },
  { href: "/about", label: "About", icon: "about" },
  { href: "/contact", label: "Contact", icon: "contact" },
];

function BrandLogo() {
  return (
    <>
      <span className="logo-mark" aria-hidden="true">
        <svg width="38" height="38" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="56" height="56" rx="15" fill="#215732" />
          <text
            x="28"
            y="33"
            textAnchor="middle"
            fontFamily="var(--font-fraunces), Georgia, 'Times New Roman', serif"
            fontSize="24"
            fontStyle="italic"
            fontWeight="700"
            fill="#ffffff"
          >
            lmb
          </text>
          <path
            d="M12.2 31.4C15.3 32 16.6 34.7 16.5 38.4 16.44 41 16.4 43.6 16.47 46.2"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.6 43.4 16.5 46.5 19.4 43.4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.9"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </svg>
      </span>
      <span className="logo-word">
        <span className="logo-word-strong">lower</span>mymedicalbills
      </span>
    </>
  );
}

export default function SidebarNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="topbar">
        <Link href="/" className="topbar-logo" aria-label="Lower My Medical Bills home">
          <BrandLogo />
        </Link>
        <button
          className="topbar-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`burger-line${open ? " burger-line--open" : ""}`} />
          <span className={`burger-line${open ? " burger-line--open" : ""}`} />
          <span className={`burger-line${open ? " burger-line--open" : ""}`} />
        </button>
      </header>

      {open && (
        <div
          className="sidebar-scrim"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar${open ? " sidebar--open" : ""}`}
        aria-label="Primary navigation"
      >
        <Link href="/" className="sidebar-logo" aria-label="Lower My Medical Bills home">
          <BrandLogo />
        </Link>

        <Link href="/analyzer" className="sidebar-cta">
          <Icon name="analyze" />
          Analyze my EOB
        </Link>

        <nav className="sidebar-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link${isActive(item.href) ? " is-active" : ""}`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="sidebar-foot-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
          <p>© 2026 Lower My Medical Bills</p>
        </div>
      </aside>
    </>
  );
}
