"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const villesData = [
  {
    nameKey: { fr: "Fès", ar: "فاس" },
    tagKey: "siege" as const,
    tagColor: "bg-[#0284c7] text-white",
    address: "Ain Chkef, Fès 32000",
    descKey: {
      fr: "Notre siège. L'équipe Dr Bricona opère depuis Fès depuis plus de 17 ans. Interventions rapides dans toute la ville et ses alentours.",
      ar: "المقر ديالنا. فريق Dr Bricona كايخدم من فاس من 17+ عام. تدخلات سريعة فكل المدينة ومحيطها.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Électricité", "Plomberie", "Électroménager", "Piscine"], ar: ["التكييف", "الفريد التجاري", "الكهرباء", "السباكة", "الإلكترومنازل", "البيسين"] },
  },
  {
    nameKey: { fr: "Rabat", ar: "الرباط" },
    tagKey: "agence" as const,
    tagColor: "bg-[#0f172a] text-white",
    address: "Rue Oued Moulouya, Rabat 10080",
    descKey: {
      fr: "Notre agence à Rabat couvre la capitale et ses environs. Équipe dédiée pour toutes les interventions.",
      ar: "الوكالة ديالنا بالرباط كاتغطي العاصمة ومحيطها. فريق مخصص لكل التدخلات.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Électricité", "Plomberie", "Électroménager", "Piscine"], ar: ["التكييف", "الفريد التجاري", "الكهرباء", "السباكة", "الإلكترومنازل", "البيسين"] },
  },
  {
    nameKey: { fr: "Casablanca", ar: "الدار البيضاء" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Dr Bricona intervient à Casablanca pour tous vos besoins en climatisation, froid commercial et multi-services.",
      ar: "Dr Bricona كاتتدخل بالدار البيضاء لكل حوايجك من تكييف، فريد تجاري وخدمات متعددة.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Électricité", "Plomberie"], ar: ["التكييف", "الفريد التجاري", "الكهرباء", "السباكة"] },
  },
  {
    nameKey: { fr: "Marrakech", ar: "مراكش" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Interventions climatisation et froid à Marrakech. Entretien piscine pour résidences et hôtels.",
      ar: "تدخلات تكييف وفريد بمراكش. صيانة البيسين للإقامات والفنادق.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Piscine"], ar: ["التكييف", "الفريد التجاري", "البيسين"] },
  },
  {
    nameKey: { fr: "Tanger", ar: "طنجة" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Dépannage et installation climatisation à Tanger. Réparation électroménager et froid commercial.",
      ar: "دبانا وتركيب تكييف بطنجة. إصلاح إلكترومنازل وفريد تجاري.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Électroménager"], ar: ["التكييف", "الفريد التجاري", "الإلكترومنازل"] },
  },
  {
    nameKey: { fr: "Tétouan", ar: "تطوان" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Interventions climatisation et électricité à Tétouan et ses alentours.",
      ar: "تدخلات تكييف وكهرباء بتطوان ومحيطها.",
    },
    services: { fr: ["Climatisation", "Électricité", "Plomberie"], ar: ["التكييف", "الكهرباء", "السباكة"] },
  },
  {
    nameKey: { fr: "Mohammedia", ar: "المحمدية" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Dr Bricona intervient à Mohammedia pour la climatisation, le froid commercial et la plomberie.",
      ar: "Dr Bricona كاتتدخل بالمحمدية للتكييف والفريد التجاري والسباكة.",
    },
    services: { fr: ["Climatisation", "Froid Commercial", "Plomberie"], ar: ["التكييف", "الفريد التجاري", "السباكة"] },
  },
  {
    nameKey: { fr: "Béni Mellal", ar: "بني ملال" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Interventions climatisation et réparation électroménager à Béni Mellal.",
      ar: "تدخلات تكييف وإصلاح إلكترومنازل ببني ملال.",
    },
    services: { fr: ["Climatisation", "Électroménager"], ar: ["التكييف", "الإلكترومنازل"] },
  },
  {
    nameKey: { fr: "Oujda", ar: "وجدة" },
    tagKey: "covered" as const,
    tagColor: "bg-[#e0f2fe] text-[#0284c7]",
    address: "",
    descKey: {
      fr: "Dépannage et installation climatisation à Oujda. Froid commercial sur demande.",
      ar: "دبانا وتركيب تكييف بوجدة. فريد تجاري حسب الطلب.",
    },
    services: { fr: ["Climatisation", "Froid Commercial"], ar: ["التكييف", "الفريد التجاري"] },
  },
];

export default function Villes() {
  const { lang } = useLang();
  const tr = t[lang].villes;

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Nos%20villes.avif"
        imageAlt="Nos Villes — Dr Bricona"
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
            {villesData.map((ville, i) => (
              <div key={i} className="bg-white border border-[#e2e8f0] rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-[#0284c7] shrink-0" />
                    <h3 className="font-heading text-xl font-bold text-[#0f172a]">
                      {ville.nameKey[lang]}
                    </h3>
                  </div>
                  <span className={`text-xs font-semibold font-heading px-2.5 py-1 rounded-full shrink-0 ${ville.tagColor}`}>
                    {tr.tags[ville.tagKey]}
                  </span>
                </div>
                {ville.address && (
                  <p className="text-xs text-[#94a3b8] mb-3">{ville.address}</p>
                )}
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  {ville.descKey[lang]}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ville.services[lang].map((s, j) => (
                    <span key={j} className="text-xs bg-[#f1f5f9] text-[#475569] px-2.5 py-1 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
