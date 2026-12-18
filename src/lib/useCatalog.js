import { CATEGORIES, JOURNAL, PRODUCTS } from "@/data/catalog";

// The storefront reads its catalog from these hooks.
export function useProducts() {
  return { products: PRODUCTS, isLoading: false };
}

export function useProduct(slug) {
  return { product: PRODUCTS.find((item) => item.slug === slug) || null, isLoading: false };
}

export function useCategories() {
  return { categories: CATEGORIES, isLoading: false };
}

export function useJournal() {
  return { posts: JOURNAL, isLoading: false };
}