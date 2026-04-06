"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

export default function Services() {
  const { lang } = useLang();
  const tr = t[lang].services;
  const flipDir = (i: number) =>
    i % 2 === 1 ? (lang === "ar" ? "lg:[direction:ltr]" : "lg:[direction:rtl]") : "";
  const resetDir = (i: number) =>
    i % 2 === 1 ? (lang === "ar" ? "lg:[direction:rtl]" : "lg:[direction:ltr]") : "";

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Nos%20services%20hero.avif"
        imageAlt="Nos services — Dr Bricona"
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

          <div className="flex flex-col gap-12">
            {tr.items.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${flipDir(i)}`}
              >
                <div className={`rounded-2xl overflow-hidden h-[280px] lg:h-[380px] bg-[#1e293b] ${resetDir(i)}`}>
                  {service.image ? (
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-8xl">🏊</span>
                    </div>
                  )}
                </div>
                <div className={resetDir(i)}>
                  <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
                    {tr.serviceLabel} {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold mb-3 text-[#0f172a]">
                    {service.name}
                  </h2>
                  <p className="text-[#475569] mb-6 leading-relaxed">{service.desc}</p>
                  <ul className="flex flex-col gap-2 mb-8">
                    {service.features.map((feat, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[#475569]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] shrink-0 mt-1.5" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="tel:+212631586800"
                    className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
                  >
                    {tr.diagnosticCta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#0284c7]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-[72px] h-[72px] min-w-[72px] bg-white/15 rounded-2xl flex items-center justify-center text-white shrink-0">
              <Phone className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-white font-heading text-2xl md:text-3xl font-bold mb-2">
                {tr.cta.headline}
              </h2>
              <p className="text-white/80 text-sm md:text-base">{tr.cta.desc}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a
                href="tel:+212631586800"
                dir="ltr"
                className="inline-flex items-center gap-2 bg-white text-[#0284c7] font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#f0f9ff] transition-colors"
              >
                {tr.cta.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-transparent border border-white/40 text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
              >
                {tr.cta.form}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
