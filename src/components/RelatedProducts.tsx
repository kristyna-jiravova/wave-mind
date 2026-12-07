import Image from "next/image";
import Link from "next/link";

import en from "../../i18n/local/en.json";

type RelatedProductsProps = {
  products: {
    name: string;
    slug: string;
    image: string;
    price: number;
  }[];
};

export const RelatedProducts = ({ products }: RelatedProductsProps) => {
  return (
    <section className="mx-auto mt-24 max-w-6xl">
      <h2 className="text-navy mb-7 text-2xl font-semibold">{en.relatedProducts.title}</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-10">
        {products.map((product) => (
          <div key={product.slug} className="flex flex-col items-center text-center">
            <Link href={`/shop/${product.slug}`} className="block w-full">
              <Image
                src={`/images/${product.image}`}
                alt={product.name}
                width={300}
                height={400}
                className="aspect-4/5 w-full rounded-xl object-cover"
              />
            </Link>

            <h3 className="mt-5 text-base">{product.name}</h3>

            <p className="mt-4 font-semibold">
              €{product.price.toFixed(2)}
            </p>

            <Link
              href={`/shop/${product.slug}`}
              className="mt-5 w-full rounded-lg bg-navy px-4 py-2 text-center text-sm font-medium text-white lg:w-44"
            >
              {en.relatedProducts.viewProduct}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};
