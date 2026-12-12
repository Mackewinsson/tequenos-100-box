"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Mail, MapPin, ShieldCheck, Heart, Snowflake } from "lucide-react";
import {
  CATALOG_PRICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/config/catalog.config";

const SEO_FOOTER_LINKS = [
  { label: "Tequeños crudos Málaga", href: "/tequenos" },
  { label: "Pan de Jamón artesanal Málaga", href: "/pan-de-jamon" },
  { label: "Queso Llanero fresco Málaga", href: "/quesos" },
  { label: "Tequeños al por mayor Málaga", href: "/precios/tequenos-al-por-mayor-malaga" },
  { label: "Quesos venezolanos en Málaga", href: "/quesos/queso-llanero-guayanes-mano-malaga" },
  { label: "Tequeños para eventos y bodas", href: "/eventos/tequenos-para-eventos-malaga" },
  { label: "Tequeños en Marbella", href: "/zonas/marbella" },
  { label: "Tequeños en Fuengirola", href: "/zonas/fuengirola" },
  { label: "Tequeños en Benalmádena", href: "/zonas/benalmadena" },
  { label: "Tequeños en Torremolinos", href: "/zonas/torremolinos" },
  { label: "Tequeños en Estepona", href: "/zonas/estepona" },
  { label: "Tequeños en Mijas", href: "/zonas/mijas" },
  { label: "Tequeños en Nerja", href: "/zonas/nerja" },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#070A0F] border-t border-white/5 pt-12 pb-24 sm:pb-12 text-white/60 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/5">
          
          {/* Brand & Craft */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFB703] to-[#FB8500] flex items-center justify-center font-extrabold text-black text-sm">
                {SITE_CONFIG.brandShort}
              </div>
              <span className="font-extrabold text-base tracking-tight font-display text-[#FFFDF5]">
                Tequeños <span className="text-[#FFB703]">Málaga</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed text-xs">
              Obrador artesanal en {SITE_CONFIG.region} especializado en tequeños tradicionales de queso blanco llanero. Elaboración manual y ultracongelación inmediata.
            </p>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Registro Sanitario Alimentario UE</span>
            </div>
          </div>

          {/* Guarantees & Cold Shipping */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs font-display mb-1">
              Garantía de Frío & Calidad
            </h4>
            <div className="flex items-center gap-2 text-white/60">
              <Snowflake className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>{SITE_CONFIG.deliverySchedule}</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Cadena de frío garantizada a -18°C</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB703] ml-1.5 mr-1" />
              <span>Conservación hasta 6 meses en congelador</span>
            </div>
          </div>

          {/* Direct Support */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs font-display mb-1">
              Atención de Obrador
            </h4>
            <a
              href={buildWhatsAppUrl(
                `Hola, tengo una consulta sobre la Caja de ${CATALOG_PRICES.box50Units} Tequeños en Málaga`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Obrador (9:00 - 21:00)</span>
            </a>
            <p className="flex items-center gap-2 text-white/50">
              <Mail className="w-4 h-4 text-[#FFB703] shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </p>
            <p className="flex items-center gap-2 text-white/40">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Reparto refrigerado en {SITE_CONFIG.region}</span>
            </p>
          </div>

        </div>

        {/* SEO / AEO Discovery Links */}
        <div className="py-6 border-b border-white/5">
          <h4 className="font-bold text-white/80 uppercase tracking-wider text-[11px] font-display mb-3">
            Guías, Precios HORECA y Zonas de Reparto en Málaga
          </h4>
          <nav aria-label="Guías y zonas de reparto" className="flex flex-wrap gap-x-5 gap-y-2">
            {SEO_FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/50 hover:text-[#FFB703] transition-colors text-[11px]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-[11px]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}). Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> para auténticos amantes del queso.
          </p>
        </div>

      </div>
    </footer>
  );
};
