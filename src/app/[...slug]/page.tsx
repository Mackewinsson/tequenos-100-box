import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/config/catalog.config";
import { SEO_PAGES, getSeoPageBySlug } from "@/data/seo-pages";
import { SeoPageJsonLd } from "@/components/aeo/JsonLd";
import { SeoPageTemplate } from "@/components/aeo/SeoPageTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) {
    return {};
  }

  const canonicalUrl = `${SITE_CONFIG.siteUrl}${page.path}`;

  return {
    title: page.title,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      type: "article",
      locale: "es_ES",
      images: [
        {
          url: "/images/hero-platter.jpg",
          width: 1200,
          height: 900,
          alt: page.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: ["/images/hero-platter.jpg"],
    },
  };
}

export default async function SeoCatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);

  if (!page) {
    notFound();
  }

  return (
    <>
      <SeoPageJsonLd page={page} />
      <SeoPageTemplate page={page} />
    </>
  );
}
