"use client";

import { useState } from "react";

import { Button } from "@/components/Button";

type ColorSwatchProps = {
  colors: string[];
};

export const ColorSwatch = ({ colors }: ColorSwatchProps) => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div className="flex gap-3">
      {colors.map((color) => (
        <Button
          key={color}
          variant="colorSwatch"
          type="button"
          aria-label={color}
          aria-pressed={selectedColor === color}
          className={selectedColor === color ? "ring-navy ring-2 ring-offset-2" : ""}
          style={{ backgroundColor: color }}
          onClick={() => setSelectedColor(color)}
        />
      ))}
    </div>
  );
};
