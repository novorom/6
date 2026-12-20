import type { MetadataRoute } from "next"
import { articles } from "@/lib/blog-articles"
import { collectionNamesBySlug, getCollectionProducts, isIndexableCollection } from "@/lib/cersanit-collection-index"
import { products } from "@/lib/products-data"

const SITE_URL = "https://cersanit-spb.ru"

export default function sitemap(): MetadataRoute.Sitemap {
  // Static pages — реальные даты последнего изменения, НЕ динамические
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,                        changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE_URL}/catalog`,           changeFrequency: "weekly",  priority: 0.9 },
    { url: `${SITE_URL}/stroy`,             changeFrequency: "weekly",  priority: 0.8 },
    { url: `${SITE_URL}/collections`,       changeFrequency: "weekly",  priority: 0.8 },
    { url: `${SITE_URL}/delivery`,             changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/reviews`,              changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/about`,                changeFrequency: "yearly",  priority: 0.5 },
    { url: `${SITE_URL}/contacts`,             changeFrequency: "yearly",  priority: 0.5 },
  ]

  const landingSlugs = [
    "spb",
    "keramicheskaya-plitka-spb",
    "keramogranit-spb",
    "plitka-dlya-vannoj-spb",
    "mozaika-spb",
    "dostavka-plitki-spb",
    "magazin-plitki-spb",
    "plitka-pod-derevo-spb",
    "plitka-pod-mramor-spb",
    "plitka-pod-beton-spb",
    "plitka-pod-kamen-spb",
    "plitka-dlya-kuhni-spb",
    "plitka-dlya-prihozhej-spb",
    "plitka-dlya-balkona-spb",
    "keramogranit-60x120-spb",
    "keramogranit-60x60-spb",
    "plitka-30x60-spb",
    "keramogranit-pod-derevo-spb",
    "downloads",
    "faq",
    "plitka-seraya-spb",
    "plitka-belaya-spb",
    "keramogranit-matovyy-spb",
    "plitka-dlya-dushi-spb",
    "plitka-nastennaya-spb",
    "keramogranit-45x90-spb",
    "plitka-dlya-ofisa-spb",
    "plitka-yanino-spb",
  ]
  const seoPages: MetadataRoute.Sitemap = [
    ...landingSlugs.map((slug) => ({ url: `${SITE_URL}/${slug}` })),
    { url: `${SITE_URL}/blog` },
    ...articles.map((article) => ({
      url: `${SITE_URL}${article.href}`,
    })),
  ]

  const collectionPages: MetadataRoute.Sitemap = [...collectionNamesBySlug]
    .filter(([, name]) => isIndexableCollection(getCollectionProducts(name)))
    .map(([slug]) => ({ url: `${SITE_URL}/collections/${slug}` }))

  // Product pages — с image sitemap (все фото + интерьерные для Google/Яндекс Images)
  const productPages: MetadataRoute.Sitemap = products
    .filter((p) => p.slug)
    .map((product) => {
      const allImages: string[] = []

      // Основные фото товара
      if (product.images) {
        for (const img of product.images) {
          const urls = img.includes(";") ? img.split(";").map((s) => s.trim()).filter(Boolean) : [img]
          for (const url of urls) {
            if (url.startsWith("http") && !allImages.includes(url)) allImages.push(url)
          }
        }
      } else if (product.main_image) {
        allImages.push(product.main_image)
      }

      // Интерьерные фото
      if (product.interior_images) {
        for (const url of product.interior_images) {
          if (url.startsWith("http") && !allImages.includes(url)) allImages.push(url)
        }
      }

      return {
        url: `${SITE_URL}/catalog/${product.slug}`,
          changeFrequency: "monthly" as const,
        priority: 0.75,
        images: allImages.length > 0 ? allImages : undefined,
      }
    })

  return [...staticPages, ...seoPages, ...collectionPages, ...productPages]
}
