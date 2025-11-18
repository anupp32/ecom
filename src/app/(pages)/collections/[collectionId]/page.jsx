// import { ProductCard } from "@/app/components/Products";
// import { getCollection } from "../../../../../lib/firestore/collections/read_server";
// import { getProduct } from "../../../../../lib/firestore/products/read_server";

// export default async function Page({ params }) {
//   const { collectionId } = params;
//   const collection = await getCollection({ id: collectionId });
//   return (
//     <main className="flex justify-center p-5 md:px-5 md:py-5 w-full">
//       <div className="flex flex-col gap-3 max-w-[1500px] p-5">
//         <h1 className="text-center font-semibold text-3xl">
//           {collection.name}
//         </h1>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-self-center justify-center items-center gap-6">
//           {collection?.products?.map((productId) => (
//             <ProductCard product={productId} key={productId} />
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// }

// async function Product({ productId }) {
//   const product = await getProduct({ id: productId });
//   return <ProductCard product={product} />;
// }

import { ProductCard } from "@/app/components/Products";
import { getCollection } from "../../../../../lib/firestore/collections/read_server";
import { getProduct } from "../../../../../lib/firestore/products/read_server";

export default async function Page({ params }) {
  const { collectionId } = params;
  const collection = await getCollection({ id: collectionId });

  // Fetch products one by one (or in parallel using Promise.all)
  const products = await Promise.all(
    (collection?.products || []).map((id) => getProduct({ id }))
  );

  return (
    <main className="flex justify-center p-5 md:px-5 md:py-5 w-full">
      <div className="flex flex-col gap-3 max-w-[1500px] p-5">
        <div className="w-full flex justify-center">
          <img className="h-[100px]" src={collection?.imageURL} alt="" />
        </div>
        <h1 className="text-center font-semibold text-3xl">
          {collection.title}
        </h1>
        <h1 className="text-center text-gray-600">{collection.subTitle}</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-self-center justify-center items-center gap-6">
          {products.map((product) => (
            <ProductCard product={product} key={product?.id} />
          ))}
        </div>
      </div>
    </main>
  );
}
