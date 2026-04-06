"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

export default function Realisations() {
  const { lang } = useLang();
  const tr = t[lang].realisations;

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/froid%20commercial.avif"
        imageAlt="Nos Réalisations — Dr Bricona"
      />

      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {tr.section.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-[#0f172a]">
              {tr.section.headline}
            </h2>
            <p className="text-[#475569] max-w-[580px] mx-auto text-lg">{tr.section.subtext}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tr.items.map((item, i) => (
              <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-md group">
                <div className="w-full h-[240px] bg-[#1e293b] relative overflow-hidden">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#0284c7]">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider mb-2">
                    {item.location}
                  </p>
                  <h3 className="font-heading text-xl font-bold mb-3 leading-tight text-[#0f172a]">
                    {item.title}
                  </h3>
                  <p className="text-[#475569] text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0284c7]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            {tr.cta.headline}
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-10">{tr.cta.desc}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+212631586800"
              dir="ltr"
              className="inline-flex items-center gap-2 bg-white text-[#0284c7] font-heading text-sm font-semibold uppercase tracking-wide px-8 py-4 rounded-full hover:bg-[#f0f9ff] transition-colors"
            >
              {tr.cta.phone}
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-transparent border border-white/40 text-white font-heading text-sm font-semibold uppercase tracking-wide px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
            >
              {tr.cta.form}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
