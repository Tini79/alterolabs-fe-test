import { ApiRequestError, apiRequest } from "../helpers/client";
import type { Product, ProductsResponse } from "@/types/product";

interface ProductListParams {
  limit?: number;
  skip?: number;
}

interface CategoryProductsParams extends ProductListParams {
  category: string;
}

interface SearchProductsParams extends ProductListParams {
  query: string;
}

function isProduct(value: unknown): value is Product {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "number" &&
    typeof p.title === "string" &&
    typeof p.description === "string" &&
    typeof p.category === "string" &&
    typeof p.price === "number"
  );
}

function isProductsResponse(value: unknown): value is ProductsResponse {
  if (value === null || typeof value !== "object") {
    return false;
  }

  const r = value as Record<string, unknown>;
  return (
    Array.isArray(r.products) &&
    r.products.every(isProduct) &&
    typeof r.total === "number" &&
    typeof r.skip === "number" &&
    typeof r.limit === "number"
  );
}

function validateProductsResponse(data: unknown): ProductsResponse {
  if (!isProductsResponse(data)) {
    throw new ApiRequestError(
      "Product API returned an unexpected product list shape.",
    );
  }

  return data;
}

function validateProduct(data: unknown): Product {
  if (!isProduct(data)) {
    throw new ApiRequestError("Product API returned an unexpected product shape.");
  }

  return data;
}

export function getProducts({
  limit = 20,
  skip = 0,
}: ProductListParams = {}): Promise<ProductsResponse> {
  return apiRequest<ProductsResponse>("/products", { limit, skip }).then(
    validateProductsResponse,
  );
}

export function getProductsByCategory({
  category,
  limit = 20,
  skip = 0,
}: CategoryProductsParams): Promise<ProductsResponse> {
  return apiRequest<ProductsResponse>(
    `/products/category/${encodeURIComponent(category)}`,
    { limit, skip },
  ).then(validateProductsResponse);
}

export function searchProducts({
  query,
  limit = 20,
  skip = 0,
}: SearchProductsParams): Promise<ProductsResponse> {
  return apiRequest<ProductsResponse>("/products/search", {
    q: query,
    limit,
    skip,
  }).then(validateProductsResponse);
}

export function getProductById(id: number | string): Promise<Product> {
  return apiRequest<Product>(
    `/products/${encodeURIComponent(String(id))}`,
  ).then(validateProduct);
}