"use client";

import { Phone, MapPin, ArrowRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export default function Contact() {
  const { lang } = useLang();
  const tr = t[lang].contact;
  const f = tr.form;
  const info = tr.info;

  return (
    <>
      <HeroSection
        headline={tr.hero.headline}
        subtitle={tr.hero.subtitle}
        image="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/Services/Nos%20services%20hero.avif"
        imageAlt="Contactez Dr Bricona"
      />

      <section className="py-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Form */}
          <div className="bg-white border border-[#e2e8f0] rounded-2xl p-8 shadow-sm">
            <p className="font-heading text-lg font-bold mb-6 text-[#0f172a]">{f.title}</p>
            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="flex flex-col gap-6"
              noValidate
            >
              <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY" />
              <input type="checkbox" name="botcheck" className="hidden" />
              <input type="hidden" name="subject" value={f.subject} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-name" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {f.name}
                  </label>
                  <input
                    type="text" id="c-name" name="name" required
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all"
                    placeholder={f.namePlaceholder}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="c-phone" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {f.phone}
                  </label>
                  <input
                    type="tel" id="c-phone" name="phone" required
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all"
                    placeholder="+212 6XX XX XX XX"
                  />
                </div>
              </div>

              {/* Ville dropdown */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-ville" className="font-heading text-sm font-semibold text-[#0f172a]">
                  {f.ville}
                </label>
                <div className="relative">
                  <select
                    id="c-ville" name="ville" defaultValue=""
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all appearance-none bg-white cursor-pointer"
                  >
                    <option value="" disabled>{f.villeDefault}</option>
                    {f.villes.map((v) => (
                      <option key={v.value} value={v.value}>{v.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              {/* Service dropdown */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-service" className="font-heading text-sm font-semibold text-[#0f172a]">
                  {f.service}
                </label>
                <div className="relative">
                  <select
                    id="c-service" name="service" defaultValue=""
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all appearance-none bg-white cursor-pointer"
                  >
                    <option value="" disabled>{f.serviceDefault}</option>
                    {f.services.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="c-message" className="font-heading text-sm font-semibold text-[#0f172a]">
                  {f.message}
                </label>
                <textarea
                  id="c-message" name="message"
                  className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all min-h-[120px] resize-y"
                  placeholder={f.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                className="mt-2 self-start inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
              >
                {f.submit}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-[#0f172a]">
              {info.headline}
            </h2>
            <p className="text-[#475569] text-sm leading-relaxed mb-12">{info.desc}</p>

            <div className="flex flex-col mb-12">
              <div className="flex items-center gap-4 py-4 border-b border-[#e2e8f0]">
                <div className="w-12 h-12 shrink-0 bg-[#0284c7] rounded-lg flex items-center justify-center text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider mb-0.5">
                    {info.phone1Label}
                  </p>
                  <a href="tel:+212631586800" dir="ltr" className="font-heading font-semibold text-[15px] text-[#0f172a] hover:text-[#0284c7] transition-colors">
                    +212 631 586 800
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4 border-b border-[#e2e8f0]">
                <div className="w-12 h-12 shrink-0 bg-[#0284c7] rounded-lg flex items-center justify-center text-white">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider mb-0.5">
                    {info.phone2Label}
                  </p>
                  <a href="tel:+212538830048" dir="ltr" className="font-heading font-semibold text-[15px] text-[#0f172a] hover:text-[#0284c7] transition-colors">
                    +212 538 830 048
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4 border-b border-[#e2e8f0]">
                <div className="w-12 h-12 shrink-0 bg-[#0284c7] rounded-lg flex items-center justify-center text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider mb-0.5">
                    {info.address1Label}
                  </p>
                  <p className="font-heading font-semibold text-[15px] text-[#0f172a]">{info.address1}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <div className="w-12 h-12 shrink-0 bg-[#0284c7] rounded-lg flex items-center justify-center text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#94a3b8] font-semibold uppercase tracking-wider mb-0.5">
                    {info.address2Label}
                  </p>
                  <p className="font-heading font-semibold text-[15px] text-[#0f172a]">{info.address2}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-6">
              <h3 className="font-heading text-base font-bold mb-1 text-[#0f172a]">{info.whatsappTitle}</h3>
              <p className="text-sm text-[#475569] mb-4">{info.whatsappDesc}</p>
              <a
                href="https://wa.me/212631586800?text=Bonjour%20Dr%20Bricona%2C%20je%20vous%20contacte%20depuis%20votre%20site%20web.%20J%27ai%20besoin%20de..."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-heading text-sm font-semibold uppercase tracking-wide px-6 py-3 rounded-full hover:bg-[#20ba56] transition-colors"
              >
                {info.whatsappCta}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
