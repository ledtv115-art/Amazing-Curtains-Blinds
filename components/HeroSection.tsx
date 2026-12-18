"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[640px] h-[92svh] max-h-[960px] w-full items-end overflow-hidden bg-sage-deep pt-28 pb-14 sm:pb-24"
    >
      {/* Full-bleed luxury interior photography */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/living-pleated-drapes.jpg"
          alt="Floor-to-ceiling champagne linen curtains in a sunlit luxury living room"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Subtle warm editorial scrim preserving natural daylight */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-charcoal/25" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-charcoal/60 via-charcoal/15 to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-nav text-[10px] sm:text-xs font-medium uppercase tracking-[0.26em] sm:tracking-[0.32em] text-champagne-light mb-4">
            {BUSINESS.tagline}
          </p>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-[82px] font-medium leading-[1.02] tracking-tight text-ivory">
            Beautiful Windows.
            <br />
            <span className="italic font-normal text-champagne-light">
              Beautiful Living.
            </span>
          </h1>

          <p className="mt-5 max-w-xl font-body text-sm sm:text-base font-light leading-relaxed text-ivory/90">
            Discover elegant curtains and blinds that transform your interiors.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-2.5 rounded-full bg-champagne px-6 sm:px-7 py-3.5 font-nav text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-all duration-300 hover:bg-ivory shadow-lg"
            >
              <span>Explore Collection</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href={BUSINESS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-ivory/50 bg-charcoal/35 px-6 sm:px-7 py-3.5 font-nav text-xs font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-sage"
            >
              <MessageCircle className="h-4 w-4 text-champagne-light" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
