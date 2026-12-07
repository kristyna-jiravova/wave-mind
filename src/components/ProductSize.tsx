"use client";

import { useState } from "react";

import { Button } from "./Button";

type ProductSizeProps = {
  sizes: string[];
};

export const ProductSize = ({ sizes }: ProductSizeProps) => {
  const [selectedSize, setSelectedSize] = useState(sizes[0]);

  return (
    <div className="flex gap-3">
      {sizes.map((size) => (
        <Button
          key={size}
          variant="sizeSwatch"
          type="button"
          aria-pressed={selectedSize === size}
          className={selectedSize === size ? "bg-navy! border-navy! text-white!" : ""}
          onClick={() => setSelectedSize(size)}
        >
          {size}
        </Button>
      ))}
    </div>
  );
};
