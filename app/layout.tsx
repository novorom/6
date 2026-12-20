import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CartProvider } from "@/lib/cart-context"
import { ProductsProvider } from "@/lib/products-context"

const inter = Inter({ subsets: ["latin", "cyrillic"] })

const SITE_URL = "https://cersanit-spb.ru"

export const metadata: Metadata = {
  title: {
    default: "Дом Плитки Cersanit СПб — официальный дилер, склад в Янино",
    template: "%s | Дом Плитки Cersanit СПб",
  },
  description:
    "Каталог керамической плитки, керамогранита и декоров Cersanit в Санкт-Петербурге. Цены, характеристики и актуальное наличие указаны в карточках товаров. Склад в Янино, доставка и самовывоз по согласованию.",
  metadataBase: new URL(SITE_URL),
  applicationName: "Дом Плитки Cersanit СПб",
  keywords: [
    "плитка Cersanit СПб",
    "купить керамогранит Санкт-Петербург",
    "плитка Церсанит Янино",
    "официальный дилер Cersanit",
    "керамическая плитка под дерево СПб",
    "плитка для ванной СПб",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Дом Плитки Cersanit СПб — официальный дилер, склад в Янино",
    description:
      "Каталог плитки и керамогранита Cersanit в Санкт-Петербурге. Проверяйте цену и актуальное наличие в карточке товара.",
    url: SITE_URL,
    siteName: "Дом Плитки CERSANIT",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Дом Плитки Cersanit — официальный дилер в Санкт-Петербурге",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Дом Плитки Cersanit СПб",
    description: "Каталог плитки и керамогранита Cersanit в Санкт-Петербурге. Цены и наличие — в карточках товаров.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
  other: {
    "yandex-verification": "1f85757551ab6b60",
    // Geo-метатеги для Яндекса (определение региона)
    "geo.region": "RU-SPE",
    "geo.placename": "Санкт-Петербург",
    "geo.position": "59.9311;30.3609",
    "ICBM": "59.9311, 30.3609",
  },
}

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
}

// LocalBusiness вместо Organization — более конкретный тип для Яндекса/Google
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  "@id": `${SITE_URL}/#business`,
  name: "Дом Плитки CERSANIT",
  alternateName: "Cersanit-SPb",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-cersanit.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description:
    "Официальный дилер керамической плитки и керамогранита Cersanit в Санкт-Петербурге. Склад в Янино-1. Доставка по СПб и ЛО от 1 дня.",
  telephone: "+7-905-205-09-00",
  email: "info@cersanit-spb.ru",
  priceRange: "₽₽",
  currenciesAccepted: "RUB",
  paymentAccepted: "Наличные, банковская карта, безналичный расчёт",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Заводская улица, 37",
    addressLocality: "Янино-1",
    addressRegion: "Ленинградская область",
    postalCode: "188661",
    addressCountry: "RU",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+7-905-205-09-00",
    contactType: "sales",
    areaServed: ["Санкт-Петербург", "Ленинградская область"],
    availableLanguage: "Russian",
  },
  sameAs: [
    "https://yandex.ru/maps/-/CDn892w",
    "https://zoon.ru/spb/building/internet-magazin_cersanit-spb/",
  ],
  hasMap: "https://yandex.ru/maps/-/CDn892w",
  areaServed: {
    "@type": "State",
    name: "Санкт-Петербург и Ленинградская область",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ProductsProvider>
          <CartProvider>
            <SiteHeader />
            <main className="min-h-screen">{children}</main>
            <SiteFooter />
          </CartProvider>
        </ProductsProvider>
      </body>
    </html>
  )
}
