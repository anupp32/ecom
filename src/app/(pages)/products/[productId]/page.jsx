import React from "react";
import { getProduct } from "../../../../../lib/firestore/products/read_server";
import Images from "./components/Images";
import Details from "./components/Details";
import Reviews from "./components/Reviews";
import RelatedProducts from "./components/RelatedProducts";

export default async function Page({ params }) {
  const { productId } = params;
  const product = await getProduct({ id: productId });

  return (
    <main className="p-5 md:p-8">
      <section className="flex flex-col md:flex-row gap-2">
        <Images
          imageList={[product?.featureImageURL, ...(product?.imageList ?? [])]}
        />
        <Details product={product} />
      </section>

      <Reviews productId={productId} />

      <RelatedProducts categoryId={product?.categoryId} />
    </main>
  );
}
