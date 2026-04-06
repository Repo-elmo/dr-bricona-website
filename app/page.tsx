"use client";

import Link from "next/link";
import {
  Star,
  CheckCircle2,
  Phone,
  Hammer,
  Shield,
  HardHat,
  Smile,
  Wrench,
  Zap,
  Thermometer,
  Activity,
  ArrowRight,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const processIcons = [Phone, CheckCircle2, Hammer, Shield];
const processColors = ["bg-[#0284c7]", "bg-[#0369a1]", "bg-[#075985]", "bg-[#0c4a6e]"];
const advantageIcons = [HardHat, Shield, Smile];
const benefitIcons = [Thermometer, Zap, Wrench, Activity];

export default function Home() {
  const { lang } = useLang();
  const tr = t[lang].home;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Dr Bricona — Espoir Froid Services (EFS)",
            "@id": "",
            telephone: "+212631586800",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Ain Chkef",
              addressLocality: "Fès",
              postalCode: "32000",
              addressCountry: "MA",
            },
          }),
        }}
      />

      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        ctaText={tr.hero.cta}
        ctaLink={tr.hero.ctaLink}
        ctaSecondaryText={tr.hero.secondary}
        ctaSecondaryLink={tr.hero.secondaryLink}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Hero%201%20upscaled%20compress.avif"
        imageAlt="Dr Bricona — Climatisation & Multi-Services au Maroc"
        tall={true}
      >
        <div className="mt-8">
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
            <p className="text-sm text-white/90">{tr.hero.badge}</p>
          </div>
        </div>
      </HeroSection>

      {/* Stats Strip */}
      <section className="py-12 bg-[#0284c7]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {tr.stats.map((stat, i) => (
              <div key={i} className="text-center text-white">
                <p className="font-heading text-4xl font-extrabold leading-none">{stat.value}</p>
                <p className="text-white/80 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[480px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Pourquoi%20choisir%20Dr%20Bricona%20-%20Home%20page.avif"
              alt="Pourquoi choisir Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.whyUs.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              {tr.whyUs.headline}
            </h2>
            <ul className="flex flex-col gap-3 mb-8">
              {tr.whyUs.bullets.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#475569]">
                  <CheckCircle2 className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
            >
              {t[lang].services.section.kicker}
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-[#0f172a] relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Comment%20on%20travaille%20Simple%20Direct%20Efficace.avif"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0f172a]/75" />
        </div>
        <div className="relative z-10 w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#0284c7]/20 text-[#38bdf8] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {tr.process.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white">
              {tr.process.headline}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tr.process.steps.map((step, i) => {
              const Icon = processIcons[i];
              return (
                <div key={i} className={`${processColors[i]} rounded-2xl p-8 flex flex-col gap-6 relative overflow-hidden`}>
                  <span
                    className={`absolute top-4 font-heading text-6xl font-bold text-white/10 leading-none select-none ${lang === "ar" ? "left-5" : "right-5"}`}
                    dir="ltr"
                  >
                    0{i + 1}
                  </span>
                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold mb-2 text-white">{step.title}</h4>
                    <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24" id="services">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {tr.servicesSection.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {tr.servicesSection.headline}
            </h2>
            <p className="text-[#475569]">{tr.servicesSection.subtext}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tr.servicesSection.services.map((svc, i) => (
              <Link
                key={i}
                href={svc.link}
                className="group relative rounded-3xl overflow-hidden block bg-[#f8fafc] border border-[#e2e8f0] hover:-translate-y-1 hover:shadow-md transition-all"
              >
                <div className="h-[200px] w-full bg-[#1e293b] overflow-hidden">
                  {svc.image ? (
                    <img src={svc.image} alt={svc.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-5xl">🏊</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-[#0f172a] mb-4">{svc.name}</h3>
                  <span className="inline-flex items-center gap-2 text-[#0284c7] font-heading text-xs font-bold uppercase tracking-wide group-hover:gap-3 transition-all">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-[#0f172a] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#1e293b] transition-colors"
            >
              {tr.servicesSection.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.advantages.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              {tr.advantages.headline}
            </h2>
            <ul className="flex flex-col gap-8">
              {tr.advantages.points.map((item, i) => {
                const Icon = advantageIcons[i];
                return (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="w-12 h-12 shrink-0 bg-[#e0f2fe] rounded-lg flex items-center justify-center text-[#0284c7]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-[#475569] text-sm">{item.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[500px] bg-[#1e293b]">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Pourquoi%20Nos%20Clients%20Nous%20Rappellent.avif"
              alt="Dr Bricona technicien"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="rounded-xl overflow-hidden h-[300px] lg:h-[500px] bg-[#1e293b] order-last lg:order-first">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Ce%20que%20vous%20y%20gagnez.avif"
              alt="Ce que vous y gagnez — Dr Bricona"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-4">
              {tr.benefits.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {tr.benefits.headline}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {tr.benefits.cards.map((item, i) => {
                const Icon = benefitIcons[i];
                return (
                  <div key={i} className="bg-[#f8fafc] rounded-2xl p-6 border border-[#e2e8f0]">
                    <Icon className="w-7 h-7 text-[#0284c7] mb-3" />
                    <h4 className="font-heading text-lg font-bold mb-1">{item.title}</h4>
                    <p className="text-[#475569] text-sm">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#f8fafc]" id="testimonials">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {tr.testimonials.kicker}
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              {tr.testimonials.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tr.testimonials.reviews.map((review, i) => (
              <div key={i} className="rounded-2xl border border-[#e2e8f0] hover:-translate-y-1 hover:shadow-md transition-all flex flex-col bg-white p-6 gap-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-[#475569] text-sm leading-relaxed flex-1">{review.text}</p>
                <div>
                  <p className="font-heading text-sm font-bold text-[#0f172a]">{review.name}</p>
                  <p className="text-xs text-[#94a3b8]">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
