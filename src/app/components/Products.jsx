// "use client";
// import { Heart, ShoppingCart } from "lucide-react";
// import { Button } from "@heroui/react";
// import { Rating } from "@mui/material";

// export default function ProductsGridView({ products }) {
//   return (
//     <section className="w-full justify-center flex">
//       <div className="flex flex-col gap-5 max-w-[1500px] p-5">
//         <h1 className="text-center font-semibold text-2xl">Products</h1>
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-5">
//           {products?.map((item) => {
//             return <ProductCard product={item} key={item?.id} />;
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// function ProductCard({ product }) {
//   return (
//     <div className="flex flex-col gap-3 border border-gray-300 p-4 rounded-lg">
//       <div className="relative w-full">
//         <img
//           className="object-cover w-full"
//           src={product?.featureImageURL}
//           alt=""
//         />
//         <div className="absolute top-0 right-0">
//           <Button
//             variant="light"
//             color="danger"
//             className="rounded-full"
//             isIconOnly
//             size="sm"
//           >
//             <Heart size={18} />
//           </Button>
//         </div>
//       </div>
//       <h1 className="font-semibold">{product?.title}</h1>
//       <p className="text-xs text-gray-500 line-clamp-2">
//         {product?.shortDescription}
//       </p>
//       <div className="flex gap-3 items-center">
//         <Rating
//           name="product-rating"
//           defaultValue={2.5}
//           precision={0.5}
//           size="small"
//           readOnly
//         />
//         <h1 className="text-xs text-gray-400">0</h1>
//       </div>
//       <div className="flex items-center gap-4">
//         <button className="flex-1 bg-[#007bff] text-white px-4 py-2 rounded-lg text-sm">
//           Buy Now
//         </button>
//         <Button isIconOnly size="sm">
//           <ShoppingCart size={18} />
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";
import { Rating } from "@mui/material";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import AddToCartButton from "./AddToCartButton";

export default function ProductsGridView({ products }) {
  return (
    <section className="w-full flex justify-center">
      <div className="flex flex-col gap-8 max-w-[1500px] w-full p-4 md:p-6 lg:p-8">
        <h1 className="text-center font-semibold text-2xl md:text-3xl">
          Products
        </h1>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 md:gap-7">
          {products?.map((item) => (
            <ProductCard product={item} key={item?.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ product }) {
  return (
    <div className="flex flex-col gap-2 border border-gray-200 p-3 rounded-xl shadow-sm hover:shadow-md transition-all bg-white group">
      {/* Product Image */}
      <div className="relative w-full overflow-hidden rounded-lg">
        <img
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          src={product?.featureImageURL}
          alt={product?.title || "Product image"}
        />
        <div className="absolute top-2 right-2">
          <FavoriteButton productId={product?.id} />
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 gap-1.5">
        <Link href={`/products/${product?.id}`}>
          <h1 className="font-medium text-sm md:text-base line-clamp-1 hover:text-[#007bff] transition-colors">
            {product?.title}
          </h1>
        </Link>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-green-500 font-semibold text-sm">
            रु{product?.salePrice}
          </span>
          <span className="line-through text-xs text-gray-400">
            रु{product?.price}
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs text-gray-500 line-clamp-2">
          {product?.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex gap-1 items-center mt-1">
          <Rating
            name="product-rating"
            defaultValue={2.5}
            precision={0.5}
            size="small"
            readOnly
          />
          <span className="text-xs text-gray-400">0</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 mt-auto">
        <Link
          href={`/checkout?type=buynow&productId=${product?.id}`}
          className="flex-1"
        >
          <button className="w-full bg-[#007bff] hover:bg-[#0069d9] transition-colors text-white px-3 py-2 rounded-lg text-sm font-medium">
            Buy Now
          </button>
        </Link>

        <AddToCartButton productId={product?.id} />
      </div>
    </div>
  );
}
