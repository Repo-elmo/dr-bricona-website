"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, HeartHandshake, Users, BadgeCheck, Check, Wrench } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const valueIcons = [CheckCircle2, Users, Wrench];

export default function About() {
  const { lang } = useLang();
  const tr = t[lang].about;

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Pourquoi%20Nos%20Clients%20Nous%20Rappellent.avif"
        imageAlt="Dr Bricona technicien"
      />

      {/* Story */}
      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.story.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{tr.story.headline}</h2>
            <p className="text-[#475569] mb-4">{tr.story.p1}</p>
            <p className="text-[#475569] mb-4">{tr.story.p2}</p>
            <p className="text-[#475569] mb-8">{tr.story.p3}</p>
            <div className="flex gap-12">
              <div className="text-center">
                <p className="font-heading text-4xl font-extrabold text-[#0f172a] leading-none">{tr.story.stat1.value}</p>
                <p className="text-sm text-[#475569] mt-2">{tr.story.stat1.label}</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-4xl font-extrabold text-[#0f172a] leading-none">{tr.story.stat2.value}</p>
                <p className="text-sm text-[#475569] mt-2">{tr.story.stat2.label}</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[520px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/starting%20in%20fes.avif"
              alt="Dr Bricona — Notre Histoire à Fès"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {tr.values.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{tr.values.headline}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tr.values.items.map((val, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="w-14 h-14 bg-[#e0f2fe] rounded-xl flex items-center justify-center text-[#0284c7] mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-2">{val.title}</h3>
                  <p className="text-[#475569] text-sm">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 bg-[#0f172a] text-white">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">{tr.expertise.headline}</h2>
            <p className="text-white/70 mb-8">{tr.expertise.subtitle}</p>
            <ul className="flex flex-col gap-3 mb-8">
              {tr.expertise.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="tel:+212631586800" dir="ltr" className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors">
              {tr.expertise.cta}
            </a>
          </div>
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[480px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/6%20M%C3%A9tiers%20Ma%C3%AEtris%C3%A9s.avif"
              alt="6 Métiers Maîtrisés — Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="py-24 bg-[#0f172a] border-t border-white/10">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
            {tr.stats.map((stat, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="w-full md:w-px h-px md:h-16 bg-white/10" />}
                <div className="text-center">
                  <p className="font-heading text-5xl font-extrabold text-white leading-none">{stat.value}</p>
                  <p className="text-sm text-white/60 mt-2">{stat.label}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Team image placeholder */}
      <section className="pt-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="rounded-3xl overflow-hidden h-[420px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/before%20clim%20after%20clim.avif"
              alt="Avant / Après — Installation climatisation Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[400px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/pourquoi%20nous%20faire%20confiance.avif"
              alt="Pourquoi nous faire confiance — Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.trust.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{tr.trust.headline}</h2>
            <p className="text-[#475569] mb-8">{tr.trust.desc}</p>
            <ul className="flex flex-col gap-3">
              {tr.trust.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#475569]">
                  <BadgeCheck className="w-5 h-5 text-[#0284c7] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[400px] bg-[#1e293b] order-last lg:order-first">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/notre%20approch.avif"
              alt="Notre Approche — Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.approach.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">{tr.approach.headline}</h2>
            <p className="text-[#475569] mb-8">{tr.approach.desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {tr.approach.items.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-semibold font-heading text-[#0f172a]">
                  <Check className="w-4 h-4 text-[#0284c7]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors">
              {tr.approach.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
