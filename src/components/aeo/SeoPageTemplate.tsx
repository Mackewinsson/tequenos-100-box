import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  BOX50_PRODUCT,
  CATALOG_PRICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatEurShort,
} from "@/config/catalog.config";
import type { SeoPageData } from "@/data/seo-pages";
import { Footer } from "@/components/Footer";

export function SeoPageTemplate({ page }: { page: SeoPageData }) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hola, vengo de ${page.h1} y quiero pedir la ${BOX50_PRODUCT.name} (${formatEurShort(CATALOG_PRICES.box50Price)})`,
  );

  return (
    <div className="min-h-screen bg-[#0A0E14] text-[#FFFDF5] selection:bg-[#FFB703] selection:text-black flex flex-col">
      {/* Minimal Header matching landing */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#080B10]/90 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FFB703] via-[#FB8500] to-[#D97706] flex items-center justify-center font-black text-black text-xs shadow-[0_0_20px_rgba(255,183,3,0.35)]">
              {SITE_CONFIG.brandShort}
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight font-display text-[#FFFDF7]">
              Tequeños <span className="text-[#FFB703]">Málaga</span>
            </span>
          </Link>

          <Link
            href="/#precios"
            className="inline-flex items-center gap-2 bg-[#FFB703] hover:bg-[#FB8500] text-black font-extrabold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all shadow-[0_0_20px_rgba(255,183,3,0.25)] whitespace-nowrap"
          >
            <span>Comprar Caja - {formatEurShort(CATALOG_PRICES.box50Price)}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/50 mb-6 flex-wrap">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#FFB703] transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Inicio</span>
          </Link>
          <span>/</span>
          <span className="text-white/70">{page.categoryLabel}</span>
          <span>/</span>
          <span className="text-[#FFB703] font-semibold truncate">{page.h1}</span>
        </nav>

        {/* Hero / Direct Answer */}
        <section className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[#FFB703]/30 text-[#FFB703] text-xs font-bold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 fill-[#FFB703]" />
            <span>{page.heroBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight text-[#FFFDF7] leading-[1.12] mb-5">
            {page.h1}
          </h1>

          <div
            data-aeo="direct-answer"
            className="rounded-2xl bg-[#10151E] border border-[#FFB703]/30 p-5 sm:p-6 shadow-xl"
          >
            <span className="text-[11px] uppercase tracking-wider text-[#FFB703] font-bold block mb-2">
              Respuesta directa
            </span>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {page.directAnswer}
            </p>
          </div>
        </section>

        {/* Comparison / Pricing Table */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#FFFDF7] mb-4">
            {page.tableTitle}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#10151E]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#080B10]">
                  {page.tableColumns.map((col) => (
                    <th key={col} className="px-4 py-3.5 font-bold text-[#FFB703] uppercase tracking-wider text-[11px] whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {page.tableRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`px-4 py-3.5 ${
                          cellIdx === 0 ? "font-semibold text-white" : "text-white/80"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Editorial / Technical Sections */}
        <section className="space-y-6 mb-12">
          {page.sections.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl bg-[#10151E] border border-white/10 p-5 sm:p-7"
            >
              <h2 className="text-lg sm:text-xl font-extrabold font-display text-[#FFFDF7] mb-3">
                {section.heading}
              </h2>
              <p className="text-sm text-white/75 leading-relaxed mb-4">
                {section.body}
              </p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 text-xs sm:text-sm text-white/85">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FFB703] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        {/* FAQs */}
        <section className="mb-12">
          <h2 className="text-xl sm:text-2xl font-extrabold font-display text-[#FFFDF7] mb-4">
            Preguntas frecuentes
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#10151E] border border-white/10 p-5"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#FFB703] mb-2">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Conversion CTA Box */}
        <section className="rounded-3xl bg-gradient-to-b from-[#18202D] via-[#121722] to-[#0E131B] border-2 border-[#FFB703] p-6 sm:p-8 text-center mb-12 shadow-[0_20px_60px_rgba(255,183,3,0.12)]">
          <h2 className="text-2xl sm:text-3xl font-black font-display text-[#FFFDF7] mb-2">
            Haz tu pedido directo de obrador en Málaga
          </h2>
          <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto mb-6">
            {BOX50_PRODUCT.name} sin freír, congelados para freír en casa, con entrega
            refrigerada en {SITE_CONFIG.region}. {SITE_CONFIG.paymentMethod}.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#precios"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFB703] to-[#FB8500] hover:from-[#FB8500] hover:to-[#FFB703] text-black font-extrabold text-sm px-7 py-3.5 rounded-xl shadow-[0_10px_30px_rgba(255,183,3,0.3)] transition-all"
            >
              <span>{page.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Related Links */}
        <section className="border-t border-white/10 pt-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
            También te puede interesar
          </h2>
          <div className="flex flex-wrap gap-3">
            {page.relatedPaths.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="px-4 py-2 rounded-xl bg-[#10151E] border border-white/10 hover:border-[#FFB703]/50 text-xs text-white/80 hover:text-[#FFB703] transition-colors"
              >
                {rel.label}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
