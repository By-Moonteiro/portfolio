import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname, routing } from "@/i18n/routing";
import EcommerceProjectPage from "./EcommerceClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ecommerce" });
  const typedLocale = locale as (typeof routing.locales)[number];
  const projectPath = "/projects/ecommerce";
  const canonical = getPathname({ locale: typedLocale, href: projectPath });

  return {
    title: { absolute: t("metaTitle") },
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        pt: getPathname({ locale: "pt", href: projectPath }),
        en: getPathname({ locale: "en", href: projectPath }),
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: "Moonteiro",
      locale: typedLocale === "pt" ? "pt_BR" : "en_US",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: [{ url: "/preview/cover.png", width: 1878, height: 909 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: ["/preview/cover.png"],
    },
  };
}

export default function Page() {
  return <EcommerceProjectPage />;
}
