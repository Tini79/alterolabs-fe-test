"use client"

import { SelectFilter } from "../ui/select-filter";
import { useState } from "react";
import type { FormEvent } from "react";
import type { ProductCategory } from "@/types/product";
import { Button } from "../ui/button";

export function CategoryFilter({
  categories,
  selectedCategory,
  onClickButton,
  disabled = false,
}: {
  categories: ProductCategory[];
  selectedCategory: string;
  onClickButton: (selectedValue: string) => void;
  disabled?: boolean;
}) {
  const [draftCategory, setDraftCategory] = useState(selectedCategory);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onClickButton(draftCategory);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex gap-3 mb-4">
      <SelectFilter
        categories={categories}
        value={draftCategory}
        onSelectCategory={setDraftCategory}
        disabled={disabled}
      />
      <Button type="submit" name="Apply" disabled={disabled} />
    </form>
  );
}