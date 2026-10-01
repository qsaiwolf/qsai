"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 769) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Open Source", href: "/#open-source" },
    { name: "Contact", href: "/#contact" },
    { name: "CV", href: "/cv" },
  ];

  return (
    <>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 100;
          transition: all 0.3s ease;
        }

        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.25rem;
        }

        @media (min-width: 640px) {
          .navbar-inner {
            padding: 1.25rem 2rem;
          }
        }

        .navbar-logo {
          font-weight: bold;
          font-size: clamp(1.2rem, 4vw, 1.5rem);
          letter-spacing: -0.05em;
          flex-shrink: 0;
        }

        .desktop-menu {
          display: none;
        }

        @media (min-width: 769px) {
          .desktop-menu {
            display: flex;
            gap: 2rem;
          }
        }

        .mobile-menu-btn {
          display: flex !important;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.2s ease;
        }

        .mobile-menu-btn:hover,
        .mobile-menu-btn:focus {
          background: var(--surface-hover);
        }

        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }

        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          z-index: 98;
        }

        .mobile-drawer {
          position: fixed;
          top: 0;
          right: 0;
          height: 100%;
          width: min(280px, 85vw);
          background: #0d0f18;
          border-left: 1px solid var(--surface-border);
          padding: 5rem 2rem 2rem 2rem;
          z-index: 99;
          display: flex;
          flex-direction: column;
          gap: 0;
          box-shadow: -10px 0 40px rgba(0,0,0,0.5);
        }

        .mobile-drawer-link {
          font-size: 1.1rem;
          font-weight: 500;
          padding: 1rem 0;
          color: var(--text-primary);
          text-decoration: none;
          border-bottom: 1px solid var(--surface-border);
          display: flex;
          align-items: center;
          transition: color 0.2s ease, padding-left 0.2s ease;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
          min-height: 56px;
        }

        .mobile-drawer-link:last-child {
          border-bottom: none;
        }

        .mobile-drawer-link:hover,
        .mobile-drawer-link:active {
          color: var(--primary);
          padding-left: 0.5rem;
        }

        .mobile-drawer-close {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: var(--surface);
          border: 1px solid var(--surface-border);
          border-radius: 8px;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.4rem;
          display: flex;
          align-items: center;
          justify-content: center;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>

      <nav
        className="navbar"
        style={{
          padding: 0,
          background: scrolled ? 'rgba(9, 10, 15, 0.95)' : 'rgba(9, 10, 15, 0.75)',
          borderBottom: scrolled ? '1px solid var(--surface-border)' : '1px solid transparent',
        }}
      >
        <div className="navbar-inner">
          <a href="/" className="navbar-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
            Qsai<span style={{ color: 'var(--primary)' }}>.</span>
          </a>

          <div className="desktop-menu">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} style={{ fontSize: '0.9rem', fontWeight: 500 }} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="mobile-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <button
                className="mobile-drawer-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="mobile-drawer-link"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
