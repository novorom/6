import type { Metadata } from "next"
import Link from "next/link"
import { cersanitCollectionSlug, collectionNamesBySlug } from "@/lib/cersanit-collection-index"
import { cersanitHasPrice, cersanitInWarehouse, cersanitPriceUnit } from "@/lib/cersanit-product-offer"
import { notFound } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { products } from "@/lib/products-data"
import { getCollectionSeo } from "@/lib/collection-seo"
import { ProductPageClient } from "./product-client"
import { ProductCard } from "@/components/product-card"

const SITE_URL = "https://cersanit-spb.ru"

export async function generateStaticParams() {
  return products
    .filter((p) => p.slug)
    .map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return {
      title: "Товар не найден | Дом Плитки CERSANIT",
      robots: { index: false, follow: false },
    }
  }

  const priceUnit = cersanitPriceUnit(product)
  const title = [
    product.name,
    product.format ? `${product.format} см` : "",
    "— Cersanit",
    cersanitHasPrice(product) ? `— ${product.price_retail} ${priceUnit}` : "",
    "| Санкт-Петербург",
  ].filter(Boolean).join(" ")

  // Уникальное описание: комбинируем характеристики + SEO текст коллекции
  const collectionSeo = product.collection ? getCollectionSeo(product.collection) : null
  const appText = collectionSeo?.application
    ? ` ${collectionSeo.application.slice(0, 120)}...`
    : ""
  const description =
    `Купить ${product.name} в Санкт-Петербурге.` +
    (cersanitHasPrice(product) ? ` Цена ${product.price_retail} ${priceUnit}.` : "") +
    `${product.surface ? ` Поверхность: ${product.surface}.` : ""}` +
    `${product.color ? ` Цвет: ${product.color}.` : ""}` +
    `${product.format ? ` Формат ${product.format} см.` : ""}` +
    `${appText}` +
    ((product.stock_yanino ?? 0) > 0 ? ` Остаток на складе: ${product.stock_yanino}.` : "") +
    (product.sku || product.bsu ? ` Артикул: ${product.sku || product.bsu}.` : "") +
    " Уточните актуальное наличие и условия доставки у менеджера."

  return {
    title,
    description: description.slice(0, 300),
    alternates: { canonical: `${SITE_URL}/catalog/${product.slug}` },
    openGraph: {
      title,
      description: description.slice(0, 200),
      url: `${SITE_URL}/catalog/${product.slug}`,
      siteName: "Дом Плитки CERSANIT",
      locale: "ru_RU",
      type: "website",
      images: product.main_image
        ? [{ url: product.main_image, alt: product.name }]
        : [],
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) notFound()

  const priceUnit = cersanitPriceUnit(product)
  const collectionSeo = product.collection ? getCollectionSeo(product.collection) : null
  const candidateCollectionSlug = product.collection ? cersanitCollectionSlug(product.collection) : ""
  const collectionSlug = collectionNamesBySlug.has(candidateCollectionSlug) ? candidateCollectionSlug : null

  // Preload главного фото через weserv
  const rawImage = product.main_image || (product.images && product.images[0])
  const preloadUrl = rawImage
    ? `https://images.weserv.nl/?url=${rawImage.replace("https://", "").replace("http://", "")}&w=900&output=webp&q=80&il`
    : null

  // Schema.org Product — SSR для Яндекса
  const imageUrls = [...new Set([product.main_image, ...(product.images ?? [])]
    .flatMap((value) => value?.split(";") ?? [])
    .map((value) => value.trim())
    .filter((value) => /^https?:\/\//.test(value)))]
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: collectionSeo?.about
      ? `${collectionSeo.about} ${collectionSeo.application}`
      : `${product.name} — плитка Cersanit из каталога магазина в Санкт-Петербурге. Уточните актуальное наличие, стоимость и условия получения у менеджера.`,
    sku: product.sku,
    mpn: product.bsu,
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    ...(imageUrls.length ? { image: imageUrls } : {}),
    ...(cersanitHasPrice(product) ? { offers: {
      "@type": "Offer",
      price: product.price_retail,
      priceCurrency: "RUB",
      availability: cersanitInWarehouse(product)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Дом Плитки CERSANIT",
        url: SITE_URL,
      },
      url: `${SITE_URL}/catalog/${product.slug}`,
    } } : {}),
    ...(product.color ? { color: product.color } : {}),
    ...(product.material_type ? { material: product.material_type } : {}),
    ...(Number(product.width?.replace(",", ".")) > 0
      ? { width: { "@type": "QuantitativeValue", value: Number(product.width?.replace(",", ".")), unitCode: "CMT" } }
      : {}),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Каталог", item: `${SITE_URL}/catalog` },
      ...(product.collection && collectionSlug
        ? [{ "@type": "ListItem", position: 3, name: product.collection, item: `${SITE_URL}/collections/${collectionSlug}` }]
        : []),
      { "@type": "ListItem", position: collectionSlug ? 4 : 3, name: product.name, item: `${SITE_URL}/catalog/${product.slug}` },
    ],
  }

  return (
    <>
      {/* Preload главного фото */}
      {preloadUrl && (
        <link rel="preload" as="image" href={preloadUrl} fetchPriority="high" />
      )}

      {/* Schema.org — SSR, Яндекс видит без JS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />

      {/* Breadcrumb — SSR */}
      <div className="bg-muted/50 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap">
            <Link href="/" className="hover:text-primary transition-colors">Главная</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/catalog" className="hover:text-primary transition-colors">Каталог</Link>
            {product.collection && collectionSlug && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <Link href={`/collections/${collectionSlug}`} className="hover:text-primary transition-colors">
                  {product.collection}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Основной клиентский компонент */}
      <ProductPageClient slug={slug} initialProduct={product} />

      {/* SEO-блок с текстом коллекции — SSR, Яндекс читает без JS */}
      {collectionSeo && (
        <section className="bg-muted/30 border-t border-border py-10">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-lg font-bold text-foreground mb-3">
              О коллекции {product.collection}
            </h2>
            <div className="flex flex-col gap-3 text-sm text-foreground/75 leading-relaxed">
              <p>{collectionSeo.about}</p>
              <p>{collectionSeo.application}</p>
              <p>
                <strong>{product.name}</strong> — {product.product_type?.toLowerCase() || "товар Cersanit"} из каталога магазина в Санкт-Петербурге.
                {cersanitHasPrice(product) ? ` Цена: ${product.price_retail} ${priceUnit}.` : ""}
                {(product.stock_yanino ?? 0) > 0 ? ` Остаток на складе Янино: ${product.stock_yanino}.` : " Актуальное наличие уточняйте у менеджера."}
                {product.surface ? ` Поверхность: ${product.surface}.` : ""}
                {product.wear_class ? ` Класс износостойкости: ${product.wear_class}.` : ""}
                {product.slip_class ? ` Класс скользкости: ${product.slip_class}.` : ""}
              </p>
            </div>
            {collectionSlug && <div className="mt-4">
              <Link
                href={`/collections/${collectionSlug}`}
                className="text-sm text-primary hover:underline"
              >
                Все товары коллекции {product.collection} →
              </Link>
            </div>}
          </div>
        </section>
      )}

      {/* Если нет текста коллекции — общий SEO-блок */}
      {!collectionSeo && (
        <section className="bg-muted/30 border-t border-border py-10">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-lg font-bold text-foreground mb-3">
              {product.name} — купить в СПб
            </h2>
            <p className="text-sm text-foreground/75 leading-relaxed">
              {product.name} — {product.product_type?.toLowerCase() || "керамическая плитка"} Cersanit.
              {product.format ? ` Формат ${product.format} см.` : ""}
              {product.surface ? ` Поверхность ${product.surface.toLowerCase()}.` : ""}
              {product.color ? ` Цвет: ${product.color}.` : ""}
              {(product.stock_yanino ?? 0) > 0 ? ` Остаток на складе Янино-1: ${product.stock_yanino}.` : " Актуальное наличие уточняйте у менеджера."}
              {cersanitHasPrice(product) ? ` Цена: ${product.price_retail} ${priceUnit}.` : ""}
              {product.sku || product.bsu ? ` Артикул: ${product.sku || product.bsu}.` : ""}
              {" "}Условия доставки и самовывоза согласуйте с менеджером.
            </p>
          </div>
        </section>
      )}
    </>
  )
}
