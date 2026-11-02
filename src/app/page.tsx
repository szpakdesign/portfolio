"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work", suffix: "(8)" },
  { label: "Playground", href: "#playground" },
];

function MenuLink({ label, href, suffix }: (typeof navigation)[number]) {
  return (
    <a className="menu-link" href={href}>
      <span>{label}</span>
      {suffix && <span className="menu-link__suffix">{suffix}</span>}
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <main className="home" id="top">
      <header className="top-rail">
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <MenuLink key={item.label} {...item} />)}
        </nav>

        <a className="brand" href="#top" aria-label="Marcin Szpak, home">
          <img src="/assets/logo.svg" alt="" width="40" height="27" />
        </a>

        <a className="contact-button" href="mailto:marcin@szpak.io">
          <span>Say hi!</span>
          <img src="/assets/arrow.svg" alt="" width="24" height="24" />
        </a>

        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">
          <span className="hero-title__intro">Hi, I’m Marcin</span>
          <span className="hero-title__role">an AI Product Designer</span>
          <span className="hero-title__statement">
            <strong>and a Digital Artist.</strong> I design intuitive digital experiences that look and work great.
          </span>
        </h1>
        <ul className="specialties" aria-label="Specialties">
          {["AI", "UI/UX Design", "Product Design", "Design Systems", "Websites", "Branding", "Graphic Design"].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <footer className="bottom-rail">
        <a className="scroll-cue" href="#work" aria-label="Scroll to work">
          <img src="/assets/scroll.svg" alt="" width="20" height="20" />
          <span>[&nbsp;&nbsp; scroll &nbsp;&nbsp;]</span>
        </a>
        <div className="location">
          <img src="/assets/globe.svg" alt="" width="20" height="20" />
          <span>[&nbsp;&nbsp; 52°24′30″N — 16°56′03″E &nbsp;&nbsp;]</span>
        </div>
      </footer>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <nav className="mobile-menu__links">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.28, ease: "easeOut" }}
                  onClick={() => setMenuOpen(false)}
                >
                  <MenuLink {...item} />
                </motion.div>
              ))}
            </nav>
            <a className="mobile-menu__contact" href="mailto:marcin@szpak.io">
              <span>Say hi!</span>
              <img src="/assets/arrow.svg" alt="" width="24" height="24" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
