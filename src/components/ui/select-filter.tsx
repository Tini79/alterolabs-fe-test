"use client"

import type { ProductCategory } from "@/types/product";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function SelectFilter({
  categories,
  value,
  onSelectCategory,
  disabled = false,
}: {
  categories: ProductCategory[],
  value: string,
  onSelectCategory: (selectedValue: string) => void,
  disabled?: boolean,
}) {
  return (
    <>
      <div className="relative w-full min-[512px]:w-fit">
        <select
          id="category"
          name="category"
          value={value}
          onChange={(event) => onSelectCategory(event.currentTarget.value)}
          disabled={disabled}
          className="min-h-10 w-full min-[512px]:min-w-48 appearance-none rounded-full bg-porcelain px-4 pr-10 text-sm font-medium text-obsidian disabled:cursor-not-allowed disabled:opacity-50"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
        <FontAwesomeIcon size="xs" icon={faChevronDown} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-obsidian" />
      </div>
    </>
  )
}