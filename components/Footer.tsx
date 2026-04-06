"use client";

import Link from "next/link";
import { MapPin, Phone, ArrowRight, Award, Users } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const navHrefs = ["/", "/about", "/services", "/villes", "/realisations", "/faq", "/contact"];

export default function Footer() {
  const { lang } = useLang();
  const tr = t[lang].footer;
  const nav = t[lang].nav;

  const navLinks = [
    { label: nav.home, href: "/" },
    { label: nav.about, href: "/about" },
    { label: nav.services, href: "/services" },
    { label: nav.villes, href: "/villes" },
    { label: nav.realisations, href: "/realisations" },
    { label: nav.faq, href: "/faq" },
    { label: nav.contact, href: "/contact" },
  ];

  return (
    <>
      <section className="py-24 bg-[#f8fafc]" id="book">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-8 leading-tight text-[#0f172a]">
                {tr.ctaHeadline}
              </h2>
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex items-start gap-2 text-sm text-[#475569]">
                  <MapPin className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0f172a] mr-1">{tr.addressSiege}</span>
                    <span dir="ltr">{tr.siegeAddress}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#475569]">
                  <MapPin className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0f172a] mr-1">{tr.addressAgence}</span>
                    <span dir="ltr">{tr.agenceAddress}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#475569]">
                  <Phone className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0f172a] mr-1">{tr.phoneLabel}</span>
                    <a href="tel:+212631586800" dir="ltr" className="hover:text-[#0284c7] transition-colors">
                      +212 631 586 800
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-[#475569]">
                  <Phone className="w-5 h-5 text-[#0284c7] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0f172a] mr-1">{tr.fixeLabel}</span>
                    <a href="tel:+212538830048" dir="ltr" className="hover:text-[#0284c7] transition-colors">
                      +212 538 830 048
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-heading text-sm font-bold text-[#0f172a]">{tr.followUs}</span>
                <div className="flex gap-2">
                  <a
                    href="https://www.facebook.com/profile.php?id=100063451996354"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white border border-[#e2e8f0] rounded-full flex items-center justify-center text-[#475569] hover:bg-[#0284c7] hover:text-white hover:border-[#0284c7] transition-all"
                  >
                    <span className="font-bold text-xs">f</span>
                  </a>
                  <a
                    href="https://www.instagram.com/dr.bricona/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white border border-[#e2e8f0] rounded-full flex items-center justify-center text-[#475569] hover:bg-[#0284c7] hover:text-white hover:border-[#0284c7] transition-all"
                  >
                    <span className="font-bold text-xs">ig</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-8 shadow-sm">
              <p className="font-heading text-lg font-bold mb-5 text-[#0f172a]">{tr.formTitle}</p>
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                className="flex flex-col gap-4"
              >
                <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY" />
                <input type="checkbox" name="botcheck" className="hidden" />
                <input type="hidden" name="subject" value={tr.formSubject} />

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-name" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {tr.formName}
                  </label>
                  <input
                    type="text"
                    id="book-name"
                    name="name"
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all"
                    placeholder={tr.formNamePlaceholder}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-phone" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {tr.formPhone}
                  </label>
                  <input
                    type="tel"
                    id="book-phone"
                    name="phone"
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all"
                    placeholder="+212 6XX XX XX XX"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-ville" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {tr.formVille}
                  </label>
                  <input
                    type="text"
                    id="book-ville"
                    name="ville"
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all"
                    placeholder={tr.formVillePlaceholder}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="book-service" className="font-heading text-sm font-semibold text-[#0f172a]">
                    {tr.formService}
                  </label>
                  <select
                    id="book-service"
                    name="service"
                    className="w-full px-4 py-3 text-sm border-[1.5px] border-[#e2e8f0] rounded-md outline-none focus:border-[#0284c7] focus:ring-3 focus:ring-[#0284c7]/10 transition-all bg-white"
                  >
                    <option value="">{tr.formServicePlaceholder}</option>
                    {tr.formServices.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="mt-2 self-start inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
                >
                  {tr.formSubmit}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#0f172a] text-white pt-24">
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 pb-24 border-b border-[#1e293b]">
            <div>
              <Link href="/" className="flex items-center mb-4">
                <img
                  src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/EFS%20LOGO%20white%20footer.svg"
                  alt="Dr Bricona"
                  className="w-48 h-auto"
                />
              </Link>
              <p className="font-heading text-base font-bold mb-2">
                {tr.tagline}
              </p>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-8 max-w-[340px]">
                {tr.brandDesc}
              </p>
              <div className="flex items-center gap-6 flex-wrap opacity-50 grayscale">
                <div className="flex items-center gap-1 text-xs text-[#94a3b8]">
                  <Award className="w-5 h-5" />
                  <span>17+</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-[#94a3b8]">
                  <Users className="w-5 h-5" />
                  <span>9+</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4">
                {tr.footerCta}
              </h3>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-8 max-w-[340px]">
                {tr.footerCtaDesc}
              </p>
              <a
                href="tel:+212631586800"
                dir="ltr"
                className="self-start inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
              >
                {tr.footerCtaBtn}
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-8 gap-6">
            <nav className="flex items-center gap-6 flex-wrap">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#94a3b8] hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="text-xs text-[#64748b]">
              &copy; {new Date().getFullYear()} {tr.copyright}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
