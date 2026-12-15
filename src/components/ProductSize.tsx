"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type ProductSizeProps = {
  sizes: string[];
};

export const ProductSize = ({ sizes }: ProductSizeProps) => {
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  return (
    <div className="flex gap-3">
      {sizes.map((size) => (
        <button
          key={size}
          type="button"
          aria-pressed={selectedSize === size}
          onClick={() => setSelectedSize(size)}
          className={cn(
            "h-9 min-w-12 cursor-pointer rounded-md border px-3 text-sm transition-colors",
            selectedSize === size
              ? "border-navy bg-navy text-white"
              : "text-navy hover:border-navy border-gray-300 bg-white",
          )}
        >
          {size}
        </button>
      ))}
    </div>
  );
};
