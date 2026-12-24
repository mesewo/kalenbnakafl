import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { routing } from "@/i18n/routing";
import { fetchOptionalSiteContent } from "@/lib/site-content";
import type { SiteBlock, SiteSettings } from "@/lib/api";
import { getSiteBlockText } from "@/lib/site-block-catalog";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;
  if (!hasLocale(routing.locales, requestedLocale)) notFound();
  const locale = requestedLocale;
  const [settings, blocks, common] = await Promise.all([
    fetchOptionalSiteContent<SiteSettings>("/site/settings", locale),
    fetchOptionalSiteContent<{ items: SiteBlock[] }>("/site/blocks?page=contact", locale),
    getTranslations({ locale, namespace: "common" }),
  ]);
  const brand = {
    logoUrl: settings?.logo_url ? `${settings.logo_url}?w=480` : null,
    siteName: settings?.site_name || common("brand"),
    tagline: settings?.tagline || common("community"),
  };
  const contact = {
    emailAddress: getSiteBlockText(blocks?.items, "email_address", "hello@kalenbnakafl.org"),
    phone: getSiteBlockText(blocks?.items, "phone", ""),
    address: getSiteBlockText(blocks?.items, "address", ""),
  };
  return (
    <>
      <Navbar {...brand} />
      {children}
      <Footer {...brand} {...contact} />
    </>
  );
}
