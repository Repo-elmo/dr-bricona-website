"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLang } from "@/contexts/LanguageContext";
import { t } from "@/lib/translations";

const navHrefs = ["/", "/about", "/services", "/villes", "/realisations", "/faq", "/contact"];

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();
  const tr = t[lang].nav;
  const bannerTexts = t[lang].banner;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: tr.home, href: "/" },
    { label: tr.about, href: "/about" },
    { label: tr.services, href: "/services" },
    { label: tr.villes, href: "/villes" },
    { label: tr.realisations, href: "/realisations" },
    { label: tr.faq, href: "/faq" },
    { label: tr.contact, href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 80);
      setIsHidden(currentY > lastY && currentY > 200);
      setLastY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const isRTL = lang === "ar";

  return (
    <>
      {/* Banner ticker */}
      <div className="fixed top-0 left-0 right-0 z-[100] bg-[#0f172a] text-white text-sm py-1.5 overflow-hidden whitespace-nowrap">
        <motion.div
          className="inline-flex gap-8"
          animate={{ x: lang === "ar" ? [0, 1000] : [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          key={lang}
        >
          {[...bannerTexts, ...bannerTexts].map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Main header */}
      <header
        className={`fixed left-0 right-0 z-[100] py-2 bg-white/95 backdrop-blur-md border-b border-[#e5e5e5] transition-all duration-200 ${isScrolled ? "shadow-sm" : ""} ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
        style={{ top: "32px" }}
      >
        <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/EFS%20LOGO.svg"
              alt="Dr Bricona"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-heading text-sm font-medium pb-0.5 transition-colors hover:text-[#0284c7] ${pathname === link.href ? "text-[#0284c7]" : "text-[#0f172a]"}`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#0284c7] rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {/* Language switcher — desktop only */}
            <div className="hidden md:flex items-center bg-[#f1f5f9] rounded-full p-0.5 text-xs font-heading font-bold" dir="ltr">
              <button
                onClick={() => setLang("fr")}
                className={`px-3 py-1.5 rounded-full transition-all ${lang === "fr" ? "bg-[#0284c7] text-white shadow-sm" : "text-[#64748b] hover:text-[#0f172a]"}`}
              >
                Français
              </button>
              <button
                onClick={() => setLang("ar")}
                className={`px-3 py-1.5 rounded-full transition-all ${lang === "ar" ? "bg-[#0284c7] text-white shadow-sm" : "text-[#64748b] hover:text-[#0f172a]"}`}
              >
                العربية
              </button>
            </div>

            {/* Desktop CTA */}
            <a
              href="tel:+212631586800"
              dir="ltr"
              className="hidden md:inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-5 py-2.5 rounded-full hover:bg-[#0369a1] transition-colors"
            >
              {tr.cta}
              <span className="w-2 h-2 bg-white rounded-full" />
            </a>

            {/* Mobile burger */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Menu"
            >
              <Menu className="w-5 h-5 text-[#0f172a]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — slide-in drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[210] bg-black/40 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Drawer panel */}
            <motion.div
              initial={{ x: isRTL ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? "-100%" : "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className={`fixed top-0 bottom-0 z-[220] w-[300px] bg-white shadow-2xl flex flex-col ${isRTL ? "left-0" : "right-0"}`}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e5e5]">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <img
                    src="https://pub-26cdef99c06541e5b42afef78541b03e.r2.dev/websites/HVAC%20Clients/Climatisation/DR%20BRICOMA/EFS%20LOGO.svg"
                    alt="Dr Bricona"
                    className="h-10 w-auto"
                  />
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#f1f5f9] hover:bg-[#e2e8f0] transition-colors"
                >
                  <X className="w-5 h-5 text-[#0f172a]" />
                </button>
              </div>

              {/* Language switcher */}
              <div className="px-6 py-5 border-b border-[#f1f5f9]">
                <p className="text-xs font-heading font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">
                  {lang === "ar" ? "اللغة" : "Langue"}
                </p>
                <div className="flex items-center bg-[#f1f5f9] rounded-full p-1" dir="ltr">
                  <button
                    onClick={() => setLang("fr")}
                    className={`flex-1 py-2 rounded-full text-sm font-heading font-bold transition-all ${lang === "fr" ? "bg-[#0284c7] text-white shadow-sm" : "text-[#64748b] hover:text-[#0f172a]"}`}
                  >
                    Français
                  </button>
                  <button
                    onClick={() => setLang("ar")}
                    className={`flex-1 py-2 rounded-full text-sm font-heading font-bold transition-all ${lang === "ar" ? "bg-[#0284c7] text-white shadow-sm" : "text-[#64748b] hover:text-[#0f172a]"}`}
                  >
                    العربية
                  </button>
                </div>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col px-3 py-4 flex-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-heading text-base font-semibold transition-colors ${
                      pathname === link.href
                        ? "bg-[#e0f2fe] text-[#0284c7]"
                        : "text-[#0f172a] hover:bg-[#f8fafc] hover:text-[#0284c7]"
                    }`}
                  >
                    {pathname === link.href && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284c7] shrink-0" />
                    )}
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="px-6 py-5 border-t border-[#f1f5f9]">
                <a
                  href="tel:+212631586800"
                  dir="ltr"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-5 py-3.5 rounded-full hover:bg-[#0369a1] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  0631 586 800
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
