"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function PromoBanner() {
  return (
    <section className="relative flex min-h-[500px] sm:min-h-[580px] w-full items-center justify-center overflow-hidden bg-sage-deep px-5 sm:px-8">
      <Image
        src="/images/pexels-bedroom.jpg"
        alt="Opulent bespoke champagne curtains and sheer drapery in a sunlit suite"
        fill
        sizes="100vw"
        quality={90}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-charcoal/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-sage-deep/75 via-transparent to-charcoal/40" />

      <motion.div
        initial={{ opacity: 1, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.32em] text-champagne-light mb-4">
          Bespoke Window Styling
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-ivory">
          Give Your Windows the Attention They Deserve.
        </h2>
        <div className="mt-8">
          <a
            href="#products"
            className="group inline-flex items-center gap-3 rounded-full bg-champagne px-8 py-4 font-nav text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition-all duration-300 hover:bg-ivory shadow-xl"
          >
            <span>Explore Our Collection</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
