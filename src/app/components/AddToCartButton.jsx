// "use client";

// import { useAuth } from "../../../contexts/AuthContext";
// import { useUser } from "../../../lib/firestore/user/read";
// import { updateCarts } from "../../../lib/firestore/user/write";
// import { Button } from "@heroui/react";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import { useRouter } from "next/navigation";

// export default function AddToCartButton({ productId, type }) {
//   const { user } = useAuth();
//   const { data } = useUser({ uid: user?.uid });
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   const isAdded = data?.carts?.find((item) => item?.id === productId);

//   const handlClick = async () => {
//     setIsLoading(true);
//     try {
//       if (!user?.uid) {
//         router.push("/login");
//         throw new Error("Please Log In First!");
//       }
//       if (isAdded) {
//         const newList = data?.carts?.filter((item) => item?.id != productId);
//         await updateCarts({ list: newList, uid: user?.uid });
//       } else {
//         await updateCarts({
//           list: [...(data?.carts ?? []), { id: productId, quantity: 1 }],
//           uid: user?.uid,
//         });
//       }
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     setIsLoading(false);
//   };

//   if (type === "cute") {
//     return (
//       <Button
//         isLoading={isLoading}
//         isDisabled={isLoading}
//         onClick={handlClick}
//         variant="bordered"
//         className=""
//       >
//         {!isAdded && "Add To Cart"}
//         {isAdded && "Click To Remove"}
//       </Button>
//     );
//   }

//   if (type === "large") {
//     return (
//       <Button
//         isLoading={isLoading}
//         isDisabled={isLoading}
//         onClick={handlClick}
//         variant="bordered"
//         className=""
//         color="primary"
//         size="sm"
//       >
//         {!isAdded && <AddShoppingCartIcon className="text-xs" />}
//         {isAdded && <ShoppingCartIcon className="text-xs" />}
//         {!isAdded && "Add To Cart"}
//         {isAdded && "Click To Remove"}
//       </Button>
//     );
//   }

//   return (
//     <Button
//       isLoading={isLoading}
//       isDisabled={isLoading}
//       onClick={handlClick}
//       variant="flat"
//       isIconOnly
//       size="sm"
//     >
//       {!isAdded && <AddShoppingCartIcon className="text-xs" />}
//       {isAdded && <ShoppingCartIcon className="text-xs" />}
//     </Button>
//   );
// }

"use client";

import { useAuth } from "../../../contexts/AuthContext";
import { useUser } from "../../../lib/firestore/user/read";
import { updateCarts } from "../../../lib/firestore/user/write";
import { Button } from "@heroui/react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ShoppingCart, ShoppingCartIcon as CartAdded } from "lucide-react"; // switched to lucide for consistency

export default function AddToCartButton({ productId, type }) {
  const { user } = useAuth();
  const { data } = useUser({ uid: user?.uid });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const isAdded = data?.carts?.find((item) => item?.id === productId);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      if (!user?.uid) {
        router.push("/login");
        throw new Error("Please log in first!");
      }

      if (isAdded) {
        const newList = data?.carts?.filter((item) => item?.id !== productId);
        await updateCarts({ list: newList, uid: user?.uid });
        toast.success("Removed from cart");
      } else {
        await updateCarts({
          list: [...(data?.carts ?? []), { id: productId, quantity: 1 }],
          uid: user?.uid,
        });
        toast.success("Added to cart");
      }
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  // 🟠 Cute button (small, subtle)
  if (type === "cute") {
    return (
      <Button
        isLoading={isLoading}
        isDisabled={isLoading}
        onClick={handleClick}
        variant={isAdded ? "solid" : "bordered"}
        color={isAdded ? "danger" : "primary"}
        size="md"
        className="rounded-lg px-4 text-sm font-medium"
      >
        {isAdded ? "Remove" : "Add to Cart"}
      </Button>
    );
  }

  // 🔵 Large button (for product pages, more emphasis)
  if (type === "large") {
    return (
      <Button
        isLoading={isLoading}
        isDisabled={isLoading}
        onClick={handleClick}
        variant="bordered" // outlined style
        size="md"
        className="border-2 border-[#007bff] text-[#007bff] bg-transparent rounded-lg text-medium hover:bg-[#007bff]/10"
      >
        {isAdded ? (
          <>
            <CartAdded size={18} className="mr-2" />
            Remove from Cart
          </>
        ) : (
          <>
            <ShoppingCart size={18} className="mr-2" />
            Add to Cart
          </>
        )}
      </Button>
    );
  }

  // 🟢 Default (icon-only, compact for product cards)
  return (
    <Button
      isLoading={isLoading}
      isDisabled={isLoading}
      onClick={handleClick}
      variant="flat"
      isIconOnly
      size="md"
      className={`rounded-lg ${
        isAdded ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600"
      } hover:scale-110 transition`}
    >
      {isAdded ? <CartAdded size={20} /> : <ShoppingCart size={20} />}
    </Button>
  );
}
