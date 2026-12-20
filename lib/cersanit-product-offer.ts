import type { Product } from "./products-data"

export function cersanitInWarehouse(product: Product): boolean {
  // Остаток завода не гарантирует отгрузку из магазина или известную дату.
  return (product.stock_yanino ?? 0) > 0
}

export function cersanitHasPrice(product: Product): boolean {
  return Number.isFinite(product.price_retail) && product.price_retail > 0
}

export function cersanitPriceUnit(product: Product): "₽/шт" | "₽/м²" {
  return ["Мозаика", "Ступень", "Плинтус", "Вставка", "Панно"].includes(product.product_type)
    ? "₽/шт" : "₽/м²"
}
