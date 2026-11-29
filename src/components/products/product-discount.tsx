export function ProductDiscount({
  discountPercentage,
}: {
  discountPercentage?: number;
}) {
  if (!discountPercentage || discountPercentage <= 0) {
    return null;
  }

  return (
    <span className="shrink-0 rounded-full bg-sale-background px-2 py-1 text-xs font-semibold text-sale">
      {Math.round(discountPercentage)}% OFF
    </span>
  );
}