"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export const ProductQuantity = () => {
  const [quantity, setQuantity] = useState(1);

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="flex w-fit items-center rounded-lg border border-gray-300">
      <button
        type="button"
        onClick={handleDecrease}
        className="text-navy flex size-9 items-center justify-center transition-colors hover:bg-gray-100"
      >
        <Minus size={16} />
      </button>

      <span className="min-w-6 text-center">{quantity}</span>

      <button
        type="button"
        onClick={handleIncrease}
        className="text-navy flex size-9 items-center justify-center transition-colors hover:bg-gray-100"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};
