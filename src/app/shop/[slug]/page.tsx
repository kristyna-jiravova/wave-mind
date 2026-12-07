import { notFound } from "next/navigation";
import Link from "next/link";

import products from "../../../data/products.json";
import { ProductInfo } from "@/components/ProductInfo";
import { ProductGallery } from "@/components/ProductGallery";
import { RelatedProducts } from "@/components/RelatedProducts";
import en from "../../../../i18n/local/en.json";

type ProductDetailsProps = {
  params: Promise<{ slug: string }>;
};

const ProductDetails = async ({ params }: ProductDetailsProps) => {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <main className="mx-auto min-h-[75vh] max-w-7xl px-6 pt-6 pb-16">
      <nav aria-label="Breadcrumb" className="text-navy mb-6 text-sm">
        <Link href="/" className="hover:underline">
          {en.navigation.shop}
        </Link>
        <span className="mx-2">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-28">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>

      <RelatedProducts products={relatedProducts} />
    </main>
  );
};

export default ProductDetails;
