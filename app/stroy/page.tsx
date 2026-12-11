import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { Metadata } from "next"
import Script from "next/script"

const SITE_URL = "https://cersanit-spb.ru"
const pageTitle = "Плитка и керамогранит для строителей в СПб"
const description = "Подбор плитки и керамогранита для строительных бригад и подрядчиков. Каталог поставщика «Илтима», цена и наличие по запросу, оплата по счёту."
const image = `${SITE_URL}/stroy/img/photos/001.webp`
const source = readFileSync(join(process.cwd(), "data/tf-keramika-landing-v4.html"), "utf8")
const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? ""
const landingMarkup = body.replace(/<script>[\s\S]*?<\/script>/i, "")

export const metadata: Metadata = {
  title: pageTitle,
  description,
  alternates: { canonical: `${SITE_URL}/stroy` },
  robots: { index: true, follow: true },
  openGraph: {
    title: pageTitle,
    description,
    url: `${SITE_URL}/stroy`,
    siteName: "Дом Плитки Cersanit СПб",
    locale: "ru_RU",
    type: "website",
    images: [{ url: image, alt: "Плитка в разделе «Строителям»" }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    images: [image],
  },
}

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/stroy#webpage`,
  name: pageTitle,
  url: `${SITE_URL}/stroy`,
  image,
  description,
}

export default function StroyPage() {
  return (
    <>
      <link rel="stylesheet" href="/stroy/landing.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c") }}
      />
      <div id="tf-stroy-landing" dangerouslySetInnerHTML={{ __html: landingMarkup }} />
      <Script src="/stroy/landing.js" strategy="afterInteractive" />
    </>
  )
}
