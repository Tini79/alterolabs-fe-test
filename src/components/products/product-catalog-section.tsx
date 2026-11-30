"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Product, ProductCategory } from "@/types/product";
import { CategoryFilter } from "./category-filter";
import { ProductCard } from "./product-card";
import { ProductPagination } from "./product-pagination";

const PAGE_SIZE = 20;

export function ProductCatalogSection({
  products,
  categories,
  total,
  page,
  category,
  search,
}: {
  products: Product[];
  categories: ProductCategory[];
  total: number;
  page: number;
  category: string;
  search: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function navigateWith(params: URLSearchParams) {
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function applyCategory(nextCategory: string) {
    const currentPage = searchParams.get("page") ?? "1";
    const currentCategory = searchParams.get("category") ?? "";

    if (
      currentCategory === nextCategory &&
      !searchParams.get("search") &&
      currentPage === "1"
    ) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());

    params.delete("search");
    if (nextCategory) {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }
    params.set("page", "1");

    navigateWith(params);
  }

  function clearSearch() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    params.set("page", "1");
    navigateWith(params);
  }

  function changePage(nextPage: number) {
    if (nextPage === page) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(nextPage));
    navigateWith(params);
  }

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <>
      <CategoryFilter
        key={`${search}:${category}:${page}`}
        categories={categories}
        selectedCategory={category}
        onClickButton={applyCategory}
      />
      {search ? (
        <button
          type="button"
          onClick={clearSearch}
          className="mb-4 rounded underline underline-offset-2 cursor-pointer"
        >
          Clear search
        </button>
      ) : null}
      {products.length > 0 ? (
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p role="status" className="text-slate">
          {search
            ? `No products found for "${search}".`
            : "No products found for this selection."}
        </p>
      )}
      <ProductPagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={changePage}
      />
    </>
  );
}
