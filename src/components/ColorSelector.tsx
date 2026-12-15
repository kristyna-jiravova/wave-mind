"use client";

import { useState, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type ColorSelectorProps = {
  colors: string[];
};

export const ColorSelector = ({ colors }: ColorSelectorProps) => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div className="flex gap-3">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={color}
          aria-pressed={selectedColor === color}
          style={{ "--swatch-color": color } as CSSProperties}
          onClick={() => setSelectedColor(color)}
          className={cn(
            "size-8 shrink-0 rounded-full border border-gray-300 bg-(--swatch-color)",
            selectedColor === color && "ring-navy ring-2 ring-offset-2",
          )}
        />
      ))}
    </div>
  );
};
