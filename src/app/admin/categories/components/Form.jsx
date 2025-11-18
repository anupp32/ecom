// "use client";

// import React, { useState } from "react";
// import { Button } from "@heroui/react";
// import toast from "react-hot-toast";
// import { createNewCategory, updateCategory } from "../../../../../lib/firestore/categories/write";
// import { getCategory } from "../../../../../lib/firestore/categories/read_server";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useEffect } from "react";

// const Form = () => {
//   const [data, setData] = useState(null);
//   const [image, setImage] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const router = useRouter();

//   const searchParams = useSearchParams();
//   const id = searchParams.get("id");

//   const fetchData = async () => {
//     try {
//       const res = await getCategory({ id: id });
//       if (!res) {
//         toast.error("Category Not Found!");
//       } else {
//         setData(res);
//       }
//     } catch (error) {
//       toast.error(error?.message);
//     }
//   };

//   useEffect(() => {
//     if (id) {
//       fetchData();
//     }
//   }, [id]);

//   const handleData = (key, value) => {
//     setData((preData) => {
//       return {
//         ...(preData ?? {}),
//         [key]: value,
//       };
//     });
//   };

//   const handleCreate = async () => {
//     setIsLoading(true);
//     try {
//       await createNewCategory({ data: data, image: image });
//       toast.success("Successfully Created");
//       setData(null);
//       setImage(null);
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     setIsLoading(false);
//   };

//   const handleUpdate = async () => {
//     setIsLoading(true);
//     try {
//       await updateCategory({ data: data, image: image });
//       toast.success("Successfully Updated");
//       setData(null);
//       setImage(null);
//       router.push(`/admin/categories`);
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     setIsLoading(false);
//   };

//   return (
//     <div className="flex flex-col gap-3 bg-white rounded-xl p-5 w-full md:w-[400px]">
//       <h1 className="font-semibold">{id ? "Update" : "Create"} Category</h1>
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           if (id) {
//             handleUpdate();
//           } else {
//             handleCreate();
//           }
//         }}
//         className="flex flex-col gap-3"
//       >
//         <div className="flex flex-col gap-1">
//           <label htmlFor="category-name" className="text-gray-500 text-sm">
//             Image <span className="text-red-500">*</span>{" "}
//           </label>
//           {image && (
//             <div className="flex justify-center items-center p-3">
//               <img className="h-20" src={URL.createObjectURL(image)} alt="" />
//             </div>
//           )}
//           <input
//             onChange={(e) => {
//               if (e.target.files.length > 0) {
//                 setImage(e.target.files[0]);
//               }
//             }}
//             id="category-image"
//             name="category-image"
//             type="file"
//             className="border px-4 py-2 rounded-lg w-full"
//           />
//         </div>
//         <div className="flex flex-col gap-1">
//           <label htmlFor="category-name" className="text-gray-500 text-sm">
//             Name <span className="text-red-500">*</span>{" "}
//           </label>
//           <input
//             id="category-name"
//             name="category-name"
//             type="text"
//             placeholder="Enter Name"
//             value={data?.name ?? ""}
//             onChange={(e) => {
//               handleData("name", e.target.value);
//             }}
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//         </div>
//         <div className="flex flex-col gap-1">
//           <label htmlFor="category-name" className="text-gray-500 text-sm">
//             Slug <span className="text-red-500">*</span>{" "}
//           </label>
//           <input
//             id="category-slug"
//             name="category-slug"
//             type="text"
//             value={data?.slug ?? ""}
//             onChange={(e) => {
//               handleData("slug", e.target.value);
//             }}
//             placeholder="Enter Slug"
//             className="border px-4 py-2 rounded-lg w-full focus:outline-none"
//           />
//         </div>
//         <Button isLoading={isLoading} isDisabled={isLoading} type="submit">
//           {id ? "Update" : "Create"}
//         </Button>
//       </form>
//     </div>
//   );
// };

// export default Form;

"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";
import {
  createNewCategory,
  updateCategory,
} from "../../../../../lib/firestore/categories/write";
import { getCategory } from "../../../../../lib/firestore/categories/read_server";
import { useRouter, useSearchParams } from "next/navigation";

const Form = () => {
  const [data, setData] = useState(null);
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const fetchData = async () => {
    try {
      const res = await getCategory({ id });
      if (!res) {
        toast.error("Category Not Found!");
      } else {
        setData(res);
      }
    } catch (error) {
      toast.error(error?.message);
    }
  };

  useEffect(() => {
    if (id) fetchData();
  }, [id]);

  const handleData = (key, value) => {
    setData((prev) => ({ ...(prev ?? {}), [key]: value }));
  };

  const handleCreate = async () => {
    setIsLoading(true);
    try {
      await createNewCategory({ data, image });
      toast.success("Successfully Created");
      setData(null);
      setImage(null);
      router.push(`/admin/categories`);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      await updateCategory({ data, image });
      toast.success("Successfully Updated");
      setData(null);
      setImage(null);
      router.push(`/admin/categories`);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-5 bg-white rounded-2xl p-6 w-full md:w-[420px] shadow-sm">
      <h1 className="text-lg font-semibold text-gray-800">
        {id ? "Update" : "Create"} Category
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          id ? handleUpdate() : handleCreate();
        }}
        className="flex flex-col gap-4"
      >
        {/* Image Upload */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category-image"
            className="text-gray-600 text-sm font-medium"
          >
            Image <span className="text-red-500">*</span>
          </label>
          {image && (
            <div className="flex justify-center">
              <img
                className="h-24 w-24 object-cover rounded-lg border shadow-sm"
                src={URL.createObjectURL(image)}
                alt="Preview"
              />
            </div>
          )}
          <input
            onChange={(e) => {
              if (e.target.files.length > 0) {
                setImage(e.target.files[0]);
              }
            }}
            id="category-image"
            name="category-image"
            type="file"
            className="border border-gray-300 px-4 py-2 rounded-lg w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
          />
        </div>

        {/* Name Input */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category-name"
            className="text-gray-600 text-sm font-medium"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="category-name"
            name="category-name"
            type="text"
            placeholder="Enter Name"
            value={data?.name ?? ""}
            onChange={(e) => handleData("name", e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Slug Input */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="category-slug"
            className="text-gray-600 text-sm font-medium"
          >
            Slug <span className="text-red-500">*</span>
          </label>
          <input
            id="category-slug"
            name="category-slug"
            type="text"
            value={data?.slug ?? ""}
            onChange={(e) => handleData("slug", e.target.value)}
            placeholder="Enter Slug"
            className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <Button
          isLoading={isLoading}
          isDisabled={isLoading}
          type="submit"
          className="w-full bg-[#007bff] text-white"
        >
          {id ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
};

export default Form;
