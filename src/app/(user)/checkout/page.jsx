// "use client";

// import { useAuth } from "../../../../contexts/AuthContext";
// import { useProductsByIds } from "../../../../lib/firestore/products/read";
// import { useUser } from "../../../../lib/firestore/user/read";
// import { CircularProgress } from "@heroui/react";
// import { useSearchParams } from "next/navigation";
// import Checkout from "./components/Checkout";

// export default function Page() {
//   const { user } = useAuth();
//   const { data } = useUser({ uid: user?.uid });

//   const searchParams = useSearchParams();
//   const type = searchParams.get("type");
//   const productId = searchParams.get("productId");

//   const productIdsList =
//     type === "buynow" ? [productId] : data?.carts?.map((item) => item?.id);

//   const {
//     data: products,
//     error,
//     isLoading,
//   } = useProductsByIds({
//     idsList: productIdsList,
//   });

//   if (isLoading) {
//     return (
//       <div>
//         <CircularProgress />
//       </div>
//     );
//   }

//   if (error) {
//     return <div>{error}</div>;
//   }

//   if (!productIdsList && productIdsList?.length === 0) {
//     return (
//       <div>
//         <h1>Products Not Found</h1>
//       </div>
//     );
//   }

//   const productList =
//     type === "buynow"
//       ? [
//           {
//             id: productId,
//             quantity: 1,
//             product: products[0],
//           },
//         ]
//       : data?.carts?.map((item) => {
//           return {
//             ...item,
//             product: products?.find((e) => e?.id === item?.id),
//           };
//         });

//   return (
//     <main className="p-5 flex flex-col gap-4">
//       <h1 className="text-xl">Checkout</h1>
//       <Checkout productList={productList} />
//     </main>
//   );
// }

"use client";

import { useAuth } from "../../../../contexts/AuthContext";
import { useProductsByIds } from "../../../../lib/firestore/products/read";
import { useUser } from "../../../../lib/firestore/user/read";
import { CircularProgress } from "@heroui/react";
import { useSearchParams } from "next/navigation";
import Checkout from "./components/Checkout";

export default function Page() {
  const { user } = useAuth();
  const { data } = useUser({ uid: user?.uid });

  const searchParams = useSearchParams();
  const type = searchParams.get("type");
  const productId = searchParams.get("productId");

  const productIdsList =
    type === "buynow" ? [productId] : data?.carts?.map((item) => item?.id);

  const {
    data: products,
    error,
    isLoading,
  } = useProductsByIds({
    idsList: productIdsList,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <CircularProgress size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl shadow-sm text-red-600 font-medium">
          {error}
        </div>
      </div>
    );
  }

  if (!productIdsList || productIdsList.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="p-6 bg-gray-50 border rounded-xl shadow-sm text-gray-600">
          <h1 className="text-lg font-semibold">No products found in cart</h1>
          <p className="text-sm">Please add items to proceed to checkout.</p>
        </div>
      </div>
    );
  }

  const productList =
    type === "buynow"
      ? [
          {
            id: productId,
            quantity: 1,
            product: products[0],
          },
        ]
      : data?.carts?.map((item) => {
          return {
            ...item,
            product: products?.find((e) => e?.id === item?.id),
          };
        });

  return (
    <main className="w-full flex justify-center bg-gray-50 min-h-screen py-8 px-4">
      <div className="w-full max-w-6xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-gray-800">Checkout</h1>
          <p className="text-sm text-gray-500">
            Review your items and complete your purchase
          </p>
        </div>

        {/* Checkout Component */}
        <Checkout productList={productList} />
      </div>
    </main>
  );
}
