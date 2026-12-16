import { ColorSelector } from "@/components/ColorSelector";
import { ProductSize } from "@/components/ProductSize";
import { ProductQuantity } from "@/components/ProductQuantity";
import en from "../../i18n/local/en.json";
import { type Product } from "@/types/product";

type ProductInfoProps = {
  product: Pick<Product, "name" | "price" | "description" | "colors" | "sizes">;
};

export const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div className="text-navy w-full max-w-115">
      <h1 className="mb-2 text-3xl font-light">{product.name}</h1>

      <p className="mb-6 text-2xl font-semibold">€{product.price.toFixed(2)}</p>

      <div className="mb-6 flex items-start gap-8">
        <div>
          <p className="mb-3 text-sm font-medium">{en.product.color}</p>
          <ColorSelector colors={product.colors} />
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">{en.product.quantity}</p>
          <ProductQuantity />
        </div>
      </div>

      {product.sizes.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 text-sm font-medium">{en.product.size}</p>
          <ProductSize sizes={product.sizes} />
        </div>
      )}

      <button
        type="button"
        className="bg-navy h-12 w-full cursor-pointer rounded-lg px-6 text-sm font-medium text-white"
      >
        {en.product.addToBag}
      </button>

      <div className="mt-8 border-t border-gray-300 pt-4">
        <h2 className="mb-3 text-base font-medium">{en.product.productDetails}</h2>

        <p className="text-navy/80 text-sm leading-7">{product.description}</p>
      </div>

      <div className="mt-6 border-t border-gray-300 pt-4">
        <h2 className="mb-3 text-base font-medium">{en.product.careGuide}</h2>

        <p className="text-navy/80 text-sm leading-7">{en.product.careInstructions}</p>
      </div>
    </div>
  );
};
