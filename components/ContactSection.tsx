"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS, PRODUCT_COLLECTIONS } from "@/lib/data";

interface ContactSectionProps {
  selectedProduct: string;
  onSelectProduct: (productTitle: string) => void;
}

export function ContactSection({
  selectedProduct,
  onSelectProduct,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const product = selectedProduct || PRODUCT_COLLECTIONS[0].title;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappPrefilledHref = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hello Amazing Curtains & Blinds, my name is ${name || "a customer"} (${phone || "phone not provided"}). I am interested in ${product}. ${message}`
  )}`;

  return (
    <section
      id="contact"
      className="bg-ivory py-20 sm:py-28 px-5 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 1, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.28em] text-taupe mb-3">
            Connect With Us
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-medium leading-tight text-sage">
            Visit Our Ludhiana Showroom
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Business Details + Map */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="rounded-2xl bg-sage p-7 sm:p-8 text-ivory shadow-[0_18px_40px_rgba(52,68,60,0.16)]">
              <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne">
                Showroom Address
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-medium tracking-wide text-ivory">
                {BUSINESS.name}
              </h3>

              <div className="mt-6 space-y-5 text-sm font-light text-ivory/90">
                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 text-champagne mt-1 shrink-0" />
                  <div>
                    <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-champagne-light mb-0.5">
                      Phone
                    </p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-base font-medium text-ivory hover:text-champagne transition-colors"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-champagne mt-1 shrink-0" />
                  <div>
                    <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-champagne-light mb-0.5">
                      Address
                    </p>
                    <p className="leading-relaxed text-ivory/90">
                      {BUSINESS.addressShort}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-5 py-3 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:bg-ivory"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 rounded-full border border-champagne/60 px-5 py-3 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-sage-deep"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-champagne" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-2xl border border-champagne/30 bg-ivory-soft shadow-sm">
              <iframe
                title="Amazing Curtains & Blinds Location Map"
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 grayscale-[15%] contrast-[1.02]"
              />
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl bg-ivory-soft p-7 sm:p-10 border border-champagne/25 shadow-[0_16px_45px_rgba(48,47,43,0.06)]"
          >
            <h3 className="font-heading text-3xl sm:text-4xl font-medium text-sage">
              Request a Consultation
            </h3>
            <p className="mt-2 font-body text-sm font-light text-charcoal/75">
              Share your window requirements and our team will assist you with
              fabric options and tailored sizing.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-sage/20 bg-ivory p-8 text-center">
                <CheckCircle2 className="mx-auto h-11 w-11 text-sage" />
                <h4 className="mt-4 font-heading text-3xl font-medium text-sage">
                  Enquiry Received
                </h4>
                <p className="mt-2 font-body text-sm font-light text-charcoal/80 max-w-md mx-auto">
                  Thank you, {name}. We have noted your interest in{" "}
                  <span className="font-medium text-sage">{product}</span>. For
                  immediate assistance, send your enquiry directly on WhatsApp.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappPrefilledHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-nav text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-md hover:brightness-95 transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="rounded-full border border-taupe/40 px-6 py-3 font-nav text-xs font-semibold uppercase tracking-[0.15em] text-charcoal hover:bg-sage/5 transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-sage mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-taupe/35 bg-ivory px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-sage mb-2"
                    >
                      Phone *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-taupe/35 bg-ivory px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-product"
                    className="block font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-sage mb-2"
                  >
                    Product Interested In
                  </label>
                  <select
                    id="enquiry-product"
                    value={product}
                    onChange={(e) => onSelectProduct(e.target.value)}
                    className="w-full rounded-xl border border-taupe/35 bg-ivory px-4 py-3.5 text-sm text-charcoal focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage transition-colors"
                  >
                    {PRODUCT_COLLECTIONS.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-sage mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your room, window dimensions, or fabric preference..."
                    className="w-full resize-none rounded-xl border border-taupe/35 bg-ivory px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe focus:border-sage focus:outline-none focus:ring-1 focus:ring-sage transition-colors"
                  />
                </div>

                {error && (
                  <p className="text-xs font-medium text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-sage px-8 py-4 font-nav text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 hover:bg-sage-deep shadow-md"
                  >
                    <span>Send Enquiry</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={whatsappPrefilledHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-sage/35 px-6 py-4 font-nav text-xs font-semibold uppercase tracking-[0.16em] text-sage transition-colors hover:bg-sage/5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Directly</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
