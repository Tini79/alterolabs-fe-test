import { Suspense } from "react";
import { ProductCatalogSection } from "@/components/products/product-catalog-section";
import { getProductCategories } from "@/lib/api/categories";
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
} from "@/lib/api/products/products";
import Loading from "../loading";

type SearchParamValue = string | string[] | undefined;

type ProductSearchPageProps = {
  searchParams: Promise<Record<string, SearchParamValue>>;
};

const PAGE_SIZE = 20;

function firstValue(value: SearchParamValue): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function parsePage(value: string): number {
  const page = Number(value);
  const skip = (page - 1) * PAGE_SIZE;

  return Number.isSafeInteger(page) &&
    page > 0 &&
    Number.isSafeInteger(skip)
    ? page
    : 1;
}

export default function ProductSearchPage({
  searchParams,
}: ProductSearchPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <ProductSearchContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductSearchContent({
  searchParams,
}: ProductSearchPageProps) {
  const params = await searchParams;
  const search = firstValue(params.search).trim();
  const requestedCategory = firstValue(params.category).trim();
  const page = parsePage(firstValue(params.page));
  const skip = (page - 1) * PAGE_SIZE;
  const categories = await getProductCategories();

  const category =
    !search && categories.some((item) => item.slug === requestedCategory)
      ? requestedCategory
      : "";

  const result = search
    ? await searchProducts({ query: search, limit: PAGE_SIZE, skip })
    : category
      ? await getProductsByCategory({
          category,
          limit: PAGE_SIZE,
          skip,
        })
      : await getProducts({ limit: PAGE_SIZE, skip });

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-1 text-3xl font-semibold">Our Products</h1>
        <p className="text-slate">
          {search
            ? `${result.total} ${
                result.total === 1 ? "product" : "products"
              } for "${search}"`
            : category
              ? `${result.total} products in ${category}`
              : "Discover great products at amazing prices"}
        </p>
      </div>

      <ProductCatalogSection
        products={result.products}
        categories={categories}
        total={result.total}
        page={page}
        category={category}
        search={search}
      />
    </main>
  );
}
