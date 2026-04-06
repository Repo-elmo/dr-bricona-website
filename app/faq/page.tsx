"use client";

import { useState } from "react";
import { ChevronDown, PhoneCall, Mail } from "lucide-react";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { lang } = useLang();
  const tr = t[lang].faq;

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/nos%20realisations/Questions%20Fr%C3%A9quentes%20Hero.avif"
        imageAlt="Questions Fréquentes — Dr Bricona"
      />

      <section className="py-24 bg-[#f8fafc]">
        <div className="w-full max-w-[800px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.section.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {tr.section.headline}
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {tr.items.map((faq, i) => (
              <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-heading text-base font-semibold text-[#0f172a]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0284c7] shrink-0 transition-transform duration-200 ${openIndex === i ? "rotate-180" : ""}`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-[#e2e8f0] pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0f172a] text-white">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">{tr.cta.headline}</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-10">{tr.cta.desc}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+212631586800"
              dir="ltr"
              className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-8 py-4 rounded-full hover:bg-[#0369a1] transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              {tr.cta.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-transparent border border-white/30 text-white font-heading text-sm font-semibold uppercase tracking-wide px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
            >
              <Mail className="w-5 h-5" />
              {tr.cta.form}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
