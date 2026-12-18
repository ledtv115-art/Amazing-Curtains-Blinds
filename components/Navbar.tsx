"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS, NAV_LINKS } from "@/lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md shadow-[0_8px_30px_rgba(48,47,43,0.06)] border-b border-champagne/25 py-3"
          : "bg-gradient-to-b from-charcoal/55 via-charcoal/20 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          aria-label="Amazing Curtains & Blinds Home"
          className="shrink-0 focus:outline-none"
        >
          <BrandLogo variant={scrolled ? "dark" : "light"} />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-nav text-[12px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 relative group ${
                scrolled
                  ? "text-charcoal hover:text-sage"
                  : "text-ivory/95 hover:text-champagne-light"
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-champagne transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop WhatsApp CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
              scrolled
                ? "bg-sage text-ivory hover:bg-sage-deep shadow-sm"
                : "bg-champagne text-charcoal hover:bg-ivory shadow-md"
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              scrolled
                ? "border-taupe/40 text-charcoal hover:bg-sage/10"
                : "border-ivory/40 text-ivory hover:bg-ivory/15"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-ivory/98 backdrop-blur-lg border-b border-champagne/30"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-nav text-xs font-medium uppercase tracking-[0.22em] text-charcoal border-b border-taupe/15 hover:text-sage transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-sage px-6 py-3.5 font-nav text-xs font-semibold uppercase tracking-[0.16em] text-ivory"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
