"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { Button } from "./Button";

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
      <Button variant="quantity" type="button" onClick={handleDecrease}>
        <Minus size={16} />
      </Button>

      <span className="min-w-6 text-center">{quantity}</span>

      <Button variant="quantity" type="button" onClick={handleIncrease}>
        <Plus size={16} />
      </Button>
    </div>
  );
};
