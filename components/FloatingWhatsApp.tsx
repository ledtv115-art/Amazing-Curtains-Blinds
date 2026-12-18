"use client";

import React from "react";
import { BUSINESS } from "@/lib/data";

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group flex items-center gap-3">
      {/* Tooltip */}
      <span className="pointer-events-none hidden sm:inline-block translate-x-2 rounded-full bg-charcoal px-4 py-1.5 font-nav text-[11px] font-medium tracking-wider text-ivory opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Chat With Us
      </span>

      <a
        href={BUSINESS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat With Us on WhatsApp"
        title="Chat With Us"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] transition-transform duration-300 hover:scale-108 focus:outline-none focus:ring-2 focus:ring-champagne focus:ring-offset-2"
      >
        {/* Subtle pulse ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping"
          style={{ animationDuration: "2.8s" }}
        />

        {/* Official white WhatsApp vector icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.647 2.667 2.667 8.647 2.667 16c0 2.353.613 4.647 1.776 6.669L2.556 29.55l7.043-1.848A13.28 13.28 0 0 0 16.002 29.333c7.353 0 13.331-5.98 13.331-13.333S23.355 2.667 16.002 2.667zm0 24.442c-2.078 0-4.115-.558-5.893-1.613l-.422-.251-4.18 1.096 1.116-4.075-.275-.438A11.06 11.06 0 0 1 4.89 16c0-6.127 4.985-11.112 11.112-11.112 6.125 0 11.111 4.985 11.111 11.112 0 6.125-4.986 11.109-11.111 11.109zm6.096-8.321c-.334-.168-1.977-.976-2.283-1.088-.307-.112-.529-.168-.752.167-.223.335-.864 1.088-1.059 1.312-.195.223-.391.251-.725.084-.334-.168-1.412-.521-2.69-1.66-.994-.887-1.665-1.981-1.86-2.316-.195-.335-.021-.516.146-.682.151-.15.334-.391.502-.586.167-.195.223-.335.335-.558.111-.223.056-.419-.028-.586-.084-.168-.752-1.812-1.031-2.482-.271-.652-.547-.563-.752-.574l-.641-.011c-.223 0-.585.084-.892.419-.307.335-1.171 1.144-1.171 2.789 0 1.644 1.199 3.234 1.366 3.457.167.223 2.359 3.601 5.714 5.05.798.345 1.421.551 1.907.705.802.255 1.531.219 2.108.133.643-.096 1.977-.808 2.256-1.589.279-.781.279-1.451.195-1.589-.083-.14-.306-.224-.64-.391z" />
        </svg>
      </a>
    </div>
  );
}
