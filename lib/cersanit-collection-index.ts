import { products, type Product } from "./products-data"

export function cersanitCollectionSlug(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-zа-яё0-9-]/gi, "")
}

export const collectionNamesBySlug = new Map<string, string>()
for (const { collection } of products) {
  if (!collection || collection.trim().toLowerCase() === "other") continue
  const slug = cersanitCollectionSlug(collection)
  if (slug && !collectionNamesBySlug.has(slug)) collectionNamesBySlug.set(slug, collection)
}

export function getCollectionProducts(collection: string) {
  return products.filter((p) => p.collection === collection && p.slug && p.name && p.price_retail > 0)
}

export function isIndexableCollection(items: Product[]) {
  return items.length >= 3
}
