import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-24 bg-[#f8fafc]">
      <div className="text-center max-w-lg mx-auto">
        <span className="inline-flex items-center gap-1 bg-[#e0f2fe] text-[#0284c7] text-xs font-semibold font-heading tracking-wide uppercase px-3 py-1 rounded-full mb-6">
          Erreur 404
        </span>
        <h1 className="font-heading text-5xl md:text-6xl font-extrabold text-[#0f172a] mb-6">
          Page Introuvable
        </h1>
        <p className="text-[#475569] text-lg mb-10">
          Désolé, la page que vous recherchez n&apos;existe pas ou a été
          déplacée. Retournez à l&apos;accueil pour découvrir nos stores,
          rideaux et bannes sur mesure à Rabat.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#0284c7] text-white font-heading text-sm font-semibold uppercase tracking-wide px-8 py-3.5 rounded-full hover:bg-[#0369a1] transition-colors w-full sm:w-auto"
          >
            <Home className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-[#0f172a] border-2 border-[#e2e8f0] font-heading text-sm font-semibold uppercase tracking-wide px-8 py-3.5 rounded-full hover:border-[#cbd5e1] hover:bg-[#f1f5f9] transition-colors w-full sm:w-auto"
          >
            Contactez-nous
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
