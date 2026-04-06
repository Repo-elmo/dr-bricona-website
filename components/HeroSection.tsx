"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

interface Props {
  headline: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  image?: string;
  imageAlt?: string;
  tall?: boolean;
  dark?: boolean;
  children?: React.ReactNode;
}

export default function HeroSection({
  headline,
  subtitle,
  ctaText,
  ctaLink = "/contact",
  ctaSecondaryText,
  ctaSecondaryLink = "#",
  image,
  imageAlt = "",
  tall = false,
  dark = true,
  children,
}: Props) {
  return (
    <section
      className={`relative flex items-center overflow-hidden bg-[#0f172a] py-24 ${tall ? "min-h-[600px] md:min-h-[600px] max-md:min-h-[480px]" : "min-h-[300px]"}`}
    >
      {image && (
        <div className="absolute inset-0 z-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover object-center"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/60 to-[#0f172a]/20 z-[1]"></div>

      <div className="w-full max-w-[1240px] mx-auto px-4 md:px-10 relative z-[2]">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white max-w-[640px] leading-[1.1] mb-4"
        >
          {headline}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-white/80 max-w-[500px] leading-relaxed mb-8"
          >
            {subtitle}
          </motion.p>
        )}

        {(ctaText || ctaSecondaryText) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="flex gap-4 flex-wrap"
          >
            {ctaText && (
              <Link
                href={ctaLink}
                className="inline-flex items-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-[#0369a1] transition-colors"
              >
                {ctaText}
              </Link>
            )}
            {ctaSecondaryText && (
              <Link
                href={ctaSecondaryLink}
                className="inline-flex items-center gap-2 bg-transparent border border-white/40 text-white font-heading text-sm font-semibold uppercase tracking-wide px-7 py-3 rounded-full hover:bg-white/10 hover:border-white transition-colors"
              >
                {ctaSecondaryText}
              </Link>
            )}
          </motion.div>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
