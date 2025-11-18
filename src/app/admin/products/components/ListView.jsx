// "use client";

// import { useProducts } from "../../../../../lib/firestore/products/read";
// import { deleteProduct } from "../../../../../lib/firestore/products/write";
// import { Button, CircularProgress } from "@heroui/react";
// import { Edit2, Trash2 } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import toast from "react-hot-toast";

// export default function ListView() {
//   const [pageLimit, setPageLimit] = useState(10);
//   const [lastSnapDocList, setLastSnapDocList] = useState([]);

//   useEffect(() => {
//     setLastSnapDocList([]);
//   }, [pageLimit]);

//   const {
//     data: products,
//     error,
//     isLoading,
//     lastSnapDoc,
//   } = useProducts({
//     pageLimit: pageLimit,
//     lastSnapDoc:
//       lastSnapDocList?.length === 0
//         ? null
//         : lastSnapDocList[lastSnapDocList?.length - 1],
//   });

//   const handleNextPage = () => {
//     let newStack = [...lastSnapDocList];
//     newStack.push(lastSnapDoc);
//     setLastSnapDocList(newStack);
//   };

//   const handlePrePage = () => {
//     let newStack = [...lastSnapDocList];
//     newStack.pop();
//     setLastSnapDocList(newStack);
//   };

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
//   return (
//     <div className="flex-1 flex flex-col gap-3 md:pr-5 md:px-0 px-5 rounded-xl w-full overflow-x-auto">
//       <table className="border-separate border-spacing-y-3">
//         <thead>
//           <tr>
//             <th className="font-semibold border-y bg-white px-3 py-2 border-l rounded-l-lg">
//               SN
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2">Image</th>
//             <th className="font-semibold border-y bg-white px-3 py-2 text-left">
//               Title
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2 text-left">
//               Price
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2 text-left">
//               Stock
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2 text-left">
//               Orders
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2 text-left">
//               Status
//             </th>
//             <th className="font-semibold border-y bg-white px-3 py-2 border-r rounded-r-lg text-center">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {products?.map((item, index) => {
//             return (
//               <Row
//                 index={index + lastSnapDocList?.length * pageLimit}
//                 item={item}
//                 key={item?.id}
//               />
//             );
//           })}
//         </tbody>
//       </table>
//       <div className="flex justify-between text-sm py-3">
//         <Button
//           isDisabled={isLoading || lastSnapDocList?.length === 0}
//           onClick={handlePrePage}
//           size="sm"
//           variant="bordered"
//         >
//           Previous
//         </Button>
//         <select
//           value={pageLimit}
//           onChange={(e) => setPageLimit(e.target.value)}
//           className="px-5 rounded-xl"
//           name="perpage"
//           id="perpage"
//         >
//           <option value={3}>3 Items</option>
//           <option value={5}>5 Items</option>
//           <option value={10}>10 Items</option>
//           <option value={20}>20 Items</option>
//           <option value={100}>100 Items</option>
//         </select>
//         <Button
//           isDisabled={isLoading || products?.length === 0}
//           onClick={handleNextPage}
//           size="sm"
//           variant="bordered"
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// }

// function Row({ item, index }) {
//   const [isDeleting, setIsDeleting] = useState(false);
//   const router = useRouter();

//   const handleDelete = async () => {
//     if (!confirm("Are you sure?")) return;

//     setIsDeleting(true);
//     try {
//       await deleteProduct({ id: item?.id });
//       toast.success("Successfully Deleted");
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     setIsDeleting(false);
//   };

//   const handleUpdate = () => {
//     router.push(`/admin/products/form?id=${item?.id}`);
//   };

//   return (
//     <tr>
//       <td className="border-y bg-white px-3 py-2 border-l rounded-l-lg text-center">
//         {index + 1}
//       </td>
//       <td className="border-y bg-white px-3 py-2 text-center">
//         <div className="flex justify-center">
//           <img
//             className="h-10 w-10 object-cover"
//             src={item?.featureImageURL}
//             alt=""
//           />
//         </div>
//       </td>
//       <td className="border-y bg-white px-3 py-2 whitespace-nowrap">
//         {item?.title}{" "}
//         {item?.isFeatured === true && (
//           <span className="ml-2 bg-gradient-to-tr from-blue-500 to-indigo-400 text-white text-[10px] rounded-full px-3 py-1">
//             Featured
//           </span>
//         )}
//       </td>
//       <td className="border-y bg-white px-3 py-2  whitespace-nowrap">
//         {item?.salePrice < item?.price && (
//           <span className="text-xs text-gray-500 line-through">
//             ₹ {item?.price}
//           </span>
//         )}{" "}
//         ₹ {item?.salePrice}
//       </td>
//       <td className="border-y bg-white px-3 py-2">{item?.stock}</td>
//       <td className="border-y bg-white px-3 py-2">{item?.orders ?? 0}</td>
//       <td className="border-y bg-white px-3 py-2">
//         <div className="flex">
//           {item?.stock - (item?.orders ?? 0) > 0 && (
//             <div className="px-2 py-1 text-xs text-green-500 bg-green-100 font-bold rounded-md">
//               Available
//             </div>
//           )}
//           {item?.stock - (item?.orders ?? 0) <= 0 && (
//             <div className="px-2 py-1 text-xs text-red-500 bg-red-100 rounded-md">
//               Out Of Stock
//             </div>
//           )}
//         </div>
//       </td>
//       <td className="border-y bg-white px-3 py-2 border-r rounded-r-lg">
//         <div className="flex gap-2 items-center">
//           <Button
//             onClick={handleUpdate}
//             isDisabled={isDeleting}
//             isIconOnly
//             size="sm"
//           >
//             <Edit2 size={13} />
//           </Button>
//           <Button
//             onClick={handleDelete}
//             isLoading={isDeleting}
//             isDisabled={isDeleting}
//             isIconOnly
//             size="sm"
//             color="danger"
//           >
//             <Trash2 size={13} />
//           </Button>
//         </div>
//       </td>
//     </tr>
//   );
// }

"use client";

import { useProducts } from "../../../../../lib/firestore/products/read";
import { deleteProduct } from "../../../../../lib/firestore/products/write";
import { Button, CircularProgress } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ListView() {
  const [pageLimit, setPageLimit] = useState(10);
  const [lastSnapDocList, setLastSnapDocList] = useState([]);

  useEffect(() => {
    setLastSnapDocList([]);
  }, [pageLimit]);

  const {
    data: products,
    error,
    isLoading,
    lastSnapDoc,
  } = useProducts({
    pageLimit: pageLimit,
    lastSnapDoc:
      lastSnapDocList?.length === 0
        ? null
        : lastSnapDocList[lastSnapDocList?.length - 1],
  });

  const handleNextPage = () => {
    setLastSnapDocList((prev) => [...prev, lastSnapDoc]);
  };

  const handlePrePage = () => {
    setLastSnapDocList((prev) => prev.slice(0, -1));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <CircularProgress />
      </div>
    );
  }
  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="flex-1 flex flex-col gap-4 md:pr-5 md:px-0 px-2">
      <div className="overflow-x-auto rounded-xl shadow border border-gray-200">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 text-sm">
              <th className="font-semibold px-4 py-3 text-center">SN</th>
              <th className="font-semibold px-4 py-3 text-center">Image</th>
              <th className="font-semibold px-4 py-3 text-left">Title</th>
              <th className="font-semibold px-4 py-3 text-left">Price</th>
              <th className="font-semibold px-4 py-3 text-left">Stock</th>
              <th className="font-semibold px-4 py-3 text-left">Orders</th>
              <th className="font-semibold px-4 py-3 text-left">Status</th>
              <th className="font-semibold px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {products?.map((item, index) => (
              <Row
                index={index + lastSnapDocList?.length * pageLimit}
                item={item}
                key={item?.id}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-sm py-3">
        <Button
          isDisabled={isLoading || lastSnapDocList?.length === 0}
          onClick={handlePrePage}
          size="sm"
          variant="bordered"
        >
          Previous
        </Button>
        <select
          value={pageLimit}
          onChange={(e) => setPageLimit(Number(e.target.value))}
          className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none"
        >
          <option value={3}>3 Items</option>
          <option value={5}>5 Items</option>
          <option value={10}>10 Items</option>
          <option value={20}>20 Items</option>
          <option value={100}>100 Items</option>
        </select>
        <Button
          isDisabled={isLoading || products?.length === 0}
          onClick={handleNextPage}
          size="sm"
          variant="bordered"
        >
          Next
        </Button>
      </div>
    </div>
  );
}

function Row({ item, index }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure?")) return;

    setIsDeleting(true);
    try {
      await deleteProduct({ id: item?.id });
      toast.success("Successfully Deleted");
    } catch (error) {
      toast.error(error?.message);
    }
    setIsDeleting(false);
  };

  const handleUpdate = () => {
    router.push(`/admin/products/form?id=${item?.id}`);
  };

  return (
    <tr className="bg-white border-t hover:bg-gray-50 transition">
      <td className="px-4 py-3 text-center">{index + 1}</td>
      <td className="px-4 py-3 text-center">
        <img
          className="h-12 w-12 object-cover rounded-lg"
          src={item?.featureImageURL}
          alt=""
        />
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        {item?.title}{" "}
        {item?.isFeatured && (
          <span className="ml-2 inline-flex bg-gradient-to-tr from-blue-500 to-indigo-400 text-white text-[10px] font-medium rounded-full px-3 py-1">
            Featured
          </span>
        )}
      </td>
      <td className="px-4 py-3 whitespace-nowrap">
        {item?.salePrice < item?.price && (
          <span className="text-xs text-gray-400 line-through mr-1">
            ₹ {item?.price}
          </span>
        )}
        <span className="font-medium">₹ {item?.salePrice}</span>
      </td>
      <td className="px-4 py-3">{item?.stock}</td>
      <td className="px-4 py-3">{item?.orders ?? 0}</td>
      <td className="px-4 py-3">
        {item?.stock - (item?.orders ?? 0) > 0 ? (
          <span className="inline-flex px-2 py-1 text-xs font-medium text-green-600 bg-green-100 rounded-md">
            Available
          </span>
        ) : (
          <span className="inline-flex px-2 py-1 text-xs font-medium text-red-600 bg-red-100 rounded-md">
            Out Of Stock
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-center">
        <div className="flex justify-center gap-2">
          <Button
            onClick={handleUpdate}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
          >
            <Edit2 size={14} />
          </Button>
          <Button
            onClick={handleDelete}
            isLoading={isDeleting}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
            color="danger"
          >
            <Trash2 size={14} />
          </Button>
        </div>
      </td>
    </tr>
  );
}
