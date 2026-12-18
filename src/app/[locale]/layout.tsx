import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Syne } from "next/font/google";
import "@/app/globals.css";
import StarField from "@/components/layout/StarField";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getPathname, routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const typedLocale = locale as (typeof routing.locales)[number];
  const homePath = getPathname({ locale: typedLocale, href: "/" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: "%s | Moonteiro",
    },
    description,
    alternates: {
      canonical: homePath,
      languages: {
        pt: getPathname({ locale: "pt", href: "/" }),
        en: getPathname({ locale: "en", href: "/" }),
        "x-default": getPathname({ locale: "pt", href: "/" }),
      },
    },
    openGraph: {
      type: "website",
      url: homePath,
      siteName: "Moonteiro",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      title,
      description,
      images: [{ url: "/preview/cover.png", width: 1878, height: 909 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/preview/cover.png"],
    },
    verification: { google: "WWalqW_HEzZYOkyQQpoTmjfwLTYXKmKC5iLHSD2FJMA" },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "pt" | "en")) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${geistMono.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  name: "Moonteiro",
                  givenName: "Wagner",
                  familyName: "Monteiro",
                  alternateName: [
                    "Wagner Moonteiro",
                    "Moonteiro Dev",
                    "Moonteiro Portfolio",
                    "By-Moonteiro",
                  ],
                  email: "mailto:wagner@moonteiro.com.br",
                  jobTitle: locale === "pt" ? "Desenvolvedor Backend" : "Backend Developer",
                  url: SITE_URL,
                  knowsAbout: [
                    "Typescript",
                    "Node.js",
                    "React",
                    "NestJS",
                    "Next.js",
                    "PostgreSQL",
                  ],
                  sameAs: [
                    "https://github.com/By-Moonteiro",
                    "https://www.linkedin.com/in/moonteiro/",
                    "https://www.tabnews.com.br/moonteiro",
                    "https://www.npmjs.com/~moonteiro",
                    "https://dev.to/moonteiro",
                    "https://x.com/moonteirodev",
                    "https://youtube.com/@moonteirodev",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "Moonteiro",
                  alternateName: ["Moonteiro Portfolio", "Moonteiro Dev"],
                  url: `${SITE_URL}/`,
                  publisher: {
                    "@id": `${SITE_URL}/#person`,
                  },
                },
              ],
            }),
          }}
        />

        <NextIntlClientProvider messages={messages}>
          <StarField />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
