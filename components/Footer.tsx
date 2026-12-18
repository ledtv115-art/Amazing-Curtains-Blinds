import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BUSINESS, NAV_LINKS } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-sage text-ivory border-t border-champagne/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-5 font-heading text-2xl italic text-champagne-light">
              &ldquo;{BUSINESS.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-sm font-body text-xs sm:text-sm font-light leading-relaxed text-ivory/75">
              Bespoke curtains, sheer drapery, and contemporary blinds crafted
              to transform interiors across Ludhiana.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne-light transition-colors hover:bg-champagne hover:text-charcoal"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View on Google Maps"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne-light transition-colors hover:bg-champagne hover:text-charcoal"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href="#gallery"
                aria-label="Explore Visual Gallery on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne-light transition-colors hover:bg-champagne hover:text-charcoal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Connect on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne-light transition-colors hover:bg-champagne hover:text-charcoal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm font-light text-ivory/80 transition-colors hover:text-champagne-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Contact */}
          <div className="md:col-span-4">
            <h3 className="font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
              Showroom Contact
            </h3>
            <div className="mt-5 space-y-4 font-body text-sm font-light text-ivory/85">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-3 hover:text-champagne-light transition-colors"
              >
                <Phone className="h-4 w-4 text-champagne shrink-0" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-champagne mt-1 shrink-0" />
                <span className="leading-relaxed">{BUSINESS.addressFull}</span>
              </div>
              <a
                href={BUSINESS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-champagne px-5 py-2.5 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-ivory mt-2"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light text-ivory/65">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-champagne-light">
            Model Gram &bull; Ludhiana, Punjab
          </p>
        </div>
      </div>
    </footer>
  );
}
