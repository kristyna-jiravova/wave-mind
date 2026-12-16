import { ViewTransition } from "react";
import Image from "next/image";

import { type Product } from "@/types/product";

type ProductGalleryProps = {
  product: Pick<Product, "slug" | "image" | "name">;
};

export const ProductGallery = ({ product }: ProductGalleryProps) => {
  return (
    <div className="flex w-full flex-col-reverse gap-4 lg:scale-110 lg:flex-row lg:items-stretch lg:gap-5 lg:self-center">
      <div className="grid grid-cols-3 gap-3 lg:flex lg:w-29 lg:shrink-0 lg:flex-col lg:gap-4">
        <div className="aspect-square rounded-xl border border-gray-200 bg-gray-100 lg:aspect-auto lg:min-h-0 lg:flex-1" />
        <div className="aspect-square rounded-xl border border-gray-200 bg-gray-100 lg:aspect-auto lg:min-h-0 lg:flex-1" />
        <div className="aspect-square rounded-xl border border-gray-200 bg-gray-100 lg:aspect-auto lg:min-h-0 lg:flex-1" />
      </div>

      <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl lg:min-w-0 lg:flex-1">
        <ViewTransition name={product.slug}>
          <Image
            src={`/images/${product.image}`}
            alt={product.name}
            fill
            className="object-cover"
          />
        </ViewTransition>
      </div>
    </div>
  );
};
