// "use client";

// import { useAuth } from "../../../../../contexts/AuthContext";
// import {
//   createCheckoutAndGetURL,
//   createCheckoutCODAndGetId,
// } from "../../../../../lib/firestore/checkout/write";
// import { Button } from "@heroui/react";
// import confetti from "canvas-confetti";
// import { CheckSquare2Icon, Square } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import toast from "react-hot-toast";

// export default function Checkout({ productList }) {
//   const [isLoading, setIsLoading] = useState(false);
//   const [paymentMode, setPaymentMode] = useState("prepaid");
//   const [address, setAddress] = useState(null);
//   const router = useRouter();
//   const { user } = useAuth();

//   const handleAddress = (key, value) => {
//     setAddress({ ...(address ?? {}), [key]: value });
//   };

//   const totalPrice = productList?.reduce((prev, curr) => {
//     return prev + curr?.quantity * curr?.product?.salePrice;
//   }, 0);

//   const handlePlaceOrder = async () => {
//     setIsLoading(true);
//     try {
//       if (totalPrice <= 0) {
//         throw new Error("Price should be greater than 0");
//       }
//       if (!address?.fullName || !address?.mobile || !address?.addressLine1) {
//         throw new Error("Please Fill All Address Details");
//       }

//       if (!productList || productList?.length === 0) {
//         throw new Error("Product List Is Empty");
//       }

//       if (paymentMode === "prepaid") {
//         const url = await createCheckoutAndGetURL({
//           uid: user?.uid,
//           products: productList,
//           address: address,
//         });
//         router.push(url);
//       } else {
//         const checkoutId = await createCheckoutCODAndGetId({
//           uid: user?.uid,
//           products: productList,
//           address: address,
//         });
//         router.push(`/checkout-cod?checkout_id=${checkoutId}`);
//         toast.success("Successfully Placed!");
//         confetti();
//       }
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     setIsLoading(false);
//   };

//   return (
//     <section className="flex flex-col md:flex-row  gap-3">
//       <section className="flex-1 flex flex-col gap-4 border rounded-xl p-4">
//         <h1 className="text-xl">Shipping Address</h1>
//         <div className="flex flex-col gap-2">
//           <input
//             type="text"
//             id="full-name"
//             name="full-name"
//             placeholder="Full Name"
//             value={address?.fullName ?? ""}
//             onChange={(e) => {
//               handleAddress("fullName", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="tel"
//             id="mobile"
//             name="mobile"
//             placeholder="Mobile Number"
//             value={address?.mobile ?? ""}
//             onChange={(e) => {
//               handleAddress("mobile", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="email"
//             id="email"
//             name="email"
//             placeholder="Email"
//             value={address?.email ?? ""}
//             onChange={(e) => {
//               handleAddress("email", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="text"
//             id="address-line-1"
//             name="address-line-1"
//             placeholder="Enter Address Line 1"
//             value={address?.addressLine1 ?? ""}
//             onChange={(e) => {
//               handleAddress("addressLine1", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="text"
//             id="address-line-2"
//             name="address-line-2"
//             placeholder="Enter Address Line 2"
//             value={address?.addressLine2 ?? ""}
//             onChange={(e) => {
//               handleAddress("addressLine2", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="number"
//             id="pincode"
//             name="pincode"
//             placeholder="Enter Pincode"
//             value={address?.pincode ?? ""}
//             onChange={(e) => {
//               handleAddress("pincode", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="text"
//             id="city"
//             name="city"
//             placeholder="Enter City"
//             value={address?.city ?? ""}
//             onChange={(e) => {
//               handleAddress("city", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <input
//             type="text"
//             id="state"
//             name="state"
//             placeholder="Enter State"
//             value={address?.state ?? ""}
//             onChange={(e) => {
//               handleAddress("state", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//           <textarea
//             type="text"
//             id="delivery-notes"
//             name="delivery-notes"
//             placeholder="Notes about you order, e.g special notes for delivery"
//             value={address?.orderNote ?? ""}
//             onChange={(e) => {
//               handleAddress("orderNote", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//         </div>
//       </section>
//       <div className="flex-1 flex flex-col gap-3">
//         <section className="flex flex-col gap-3 border rounded-xl p-4">
//           <h1 className="text-xl">Products</h1>
//           <div className="flex flex-col gap-2">
//             {productList?.map((item) => {
//               return (
//                 <div className="flex gap-3 items-center">
//                   <img
//                     className="w-10 h-10 object-cover rounded-lg"
//                     src={item?.product?.featureImageURL}
//                     alt=""
//                   />
//                   <div className="flex-1 flex flex-col">
//                     <h1 className="text-sm">{item?.product?.title}</h1>
//                     <h3 className="text-green-600 font-semibold text-[10px]">
//                       ₹ {item?.product?.salePrice}{" "}
//                       <span className="text-black">X</span>{" "}
//                       <span className="text-gray-600">{item?.quantity}</span>
//                     </h3>
//                   </div>
//                   <div>
//                     <h3 className="text-sm">
//                       ₹ {item?.product?.salePrice * item?.quantity}
//                     </h3>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//           <div className="flex justify-between w-full items-center p-2 font-semibold">
//             <h1>Total</h1>
//             <h1>₹ {totalPrice}</h1>
//           </div>
//         </section>
//         <section className="flex flex-col gap-3 border rounded-xl p-4">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <h2 className="text-xl">Payment Mode</h2>
//             <div className="flex items-center gap-3">
//               <button
//                 onClick={() => {
//                   setPaymentMode("prepaid");
//                 }}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "prepaid" && (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 )}
//                 {paymentMode === "cod" && <Square size={13} />}
//                 Prepaid
//               </button>
//               <button
//                 onClick={() => {
//                   setPaymentMode("cod");
//                 }}
//                 className="flex items-center gap-1 text-xs"
//               >
//                 {paymentMode === "prepaid" && <Square size={13} />}
//                 {paymentMode === "cod" && (
//                   <CheckSquare2Icon className="text-blue-500" size={13} />
//                 )}
//                 Cash On Delivery
//               </button>
//             </div>
//           </div>
//           <div className="flex gap-1 items-center">
//             <CheckSquare2Icon className="text-blue-500" size={13} />
//             <h4 className="text-xs text-gray-600">
//               I agree with the{" "}
//               <span className="text-blue-700">terms & conditions</span>
//             </h4>
//           </div>
//           <Button
//             isLoading={isLoading}
//             isDisabled={isLoading}
//             onClick={handlePlaceOrder}
//             className="bg-black text-white"
//           >
//             Place Order
//           </Button>
//         </section>
//       </div>
//     </section>
//   );
// }

"use client";

import { useAuth } from "../../../../../contexts/AuthContext";
import {
  createCheckoutAndGetURL,
  createCheckoutCODAndGetId,
} from "../../../../../lib/firestore/checkout/write";
import { Button } from "@heroui/react";
import confetti from "canvas-confetti";
import { CheckSquare2Icon, Square } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Checkout({ productList }) {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState("prepaid");
  const [address, setAddress] = useState(null);
  const router = useRouter();
  const { user } = useAuth();

  const handleAddress = (key, value) => {
    setAddress({ ...(address ?? {}), [key]: value });
  };

  const totalPrice = productList?.reduce(
    (prev, curr) => prev + curr?.quantity * curr?.product?.salePrice,
    0
  );

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      if (totalPrice <= 0) throw new Error("Price should be greater than 0");
      if (!address?.fullName || !address?.mobile || !address?.addressLine1)
        throw new Error("Please Fill All Address Details");
      if (!productList || productList?.length === 0)
        throw new Error("Product List Is Empty");

      if (paymentMode === "prepaid") {
        const url = await createCheckoutAndGetURL({
          uid: user?.uid,
          products: productList,
          address: address,
        });
        router.push(url);
      } else {
        const checkoutId = await createCheckoutCODAndGetId({
          uid: user?.uid,
          products: productList,
          address: address,
        });
        router.push(`/checkout-cod?checkout_id=${checkoutId}`);
        toast.success("Successfully Placed!");
        confetti();
      }
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <section className="flex flex-col md:flex-row gap-6">
      {/* Shipping Address */}
      <section className="flex-1 flex flex-col gap-4 bg-white border border-gray-500 rounded-xl p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Shipping Address</h1>
        <div className="flex flex-col gap-3">
          {[
            { id: "fullName", placeholder: "Full Name" },
            { id: "mobile", placeholder: "Mobile Number", type: "tel" },
            { id: "email", placeholder: "Email", type: "email" },
            { id: "addressLine1", placeholder: "Address Line 1" },
            { id: "addressLine2", placeholder: "Address Line 2" },
            { id: "pincode", placeholder: "Pincode", type: "number" },
            { id: "city", placeholder: "City" },
            { id: "state", placeholder: "State" },
          ].map((field) => (
            <input
              key={field.id}
              type={field.type || "text"}
              id={field.id}
              name={field.id}
              placeholder={field.placeholder}
              value={address?.[field.id] ?? ""}
              onChange={(e) => handleAddress(field.id, e.target.value)}
              className="border border-gray-400 px-4 py-2 rounded-lg w-full focus:outline-none text-sm"
            />
          ))}

          <textarea
            id="orderNote"
            name="orderNote"
            placeholder="Notes about your order (optional)"
            value={address?.orderNote ?? ""}
            onChange={(e) => handleAddress("orderNote", e.target.value)}
            className="border border-gray-400 px-4 py-2 rounded-lg w-full focus:outline-none text-sm"
            rows={3}
          />
        </div>
      </section>

      {/* Order Summary & Payment */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Products */}
        <section className="flex flex-col gap-4 bg-white border border-gray-500 rounded-xl p-6 shadow-sm">
          <h1 className="text-xl font-semibold">Order Summary</h1>
          <div className="flex flex-col gap-3">
            {productList?.map((item) => (
              <div
                key={item?.product?.id}
                className="flex gap-3 items-center border-b pb-2 last:border-0"
              >
                <img
                  className="w-12 h-12 object-cover rounded-md"
                  src={item?.product?.featureImageURL}
                  alt={item?.product?.title}
                />
                <div className="flex-1">
                  <h1 className="text-sm font-medium line-clamp-1">
                    {item?.product?.title}
                  </h1>
                  <p className="text-xs text-gray-600">
                    ₹ {item?.product?.salePrice} × {item?.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold">
                  ₹ {item?.product?.salePrice * item?.quantity}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center pt-2 font-semibold text-base">
            <span>Total</span>
            <span>₹ {totalPrice}</span>
          </div>
        </section>

        {/* Payment */}
        <section className="flex flex-col gap-4 bg-white border border-gray-500 rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Payment Mode</h2>
          <div className="flex gap-4">
            {["prepaid", "cod"].map((mode) => (
              <button
                key={mode}
                onClick={() => setPaymentMode(mode)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition 
                  ${
                    paymentMode === mode
                      ? "bg-blue-50 border-blue-500 text-blue-600"
                      : "bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-100"
                  }`}
              >
                {paymentMode === mode ? (
                  <CheckSquare2Icon size={14} />
                ) : (
                  <Square size={14} />
                )}
                {mode === "prepaid" ? "Prepaid" : "Cash on Delivery"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-600">
            <CheckSquare2Icon className="text-blue-500" size={13} />
            <span>
              I agree with the{" "}
              <span className="text-blue-700 underline cursor-pointer">
                terms & conditions
              </span>
            </span>
          </div>

          <Button
            isLoading={isLoading}
            isDisabled={isLoading}
            onClick={handlePlaceOrder}
            className="bg-[#007bff] hover:bg-[#0069d9] text-white py-2 px-6 rounded-lg shadow-md text-sm font-medium"
          >
            Place Order
          </Button>
        </section>
      </div>
    </section>
  );
}
