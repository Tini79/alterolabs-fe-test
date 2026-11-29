import { ApiRequestError, apiRequest } from "./helpers/client";
import type { ProductCategory } from "@/types/product";

type CategoryResponse = ProductCategory[] | string[];

function isCategoryItem(value: unknown): value is string | ProductCategory {
  if (typeof value === "string") {
    return true;
  }

  if (value === null || typeof value !== "object") {
    return false;
  }

  const c = value as Record<string, unknown>;
  return typeof c.slug === "string" && typeof c.name === "string";
}

function isCategoryList(value: unknown): value is CategoryResponse {
  return Array.isArray(value) && value.every(isCategoryItem);
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  const categories = await apiRequest<CategoryResponse>("/products/categories");

  if (!isCategoryList(categories)) {
    throw new ApiRequestError(
      "Product API returned an unexpected categories shape.",
    );
  }

  return categories.map((category) => {
    if (typeof category === "string") {
      return {
        slug: category,
        name: category,
        url: `/products/category/${encodeURIComponent(category)}`,
      };
    }

    return category;
  });
}
