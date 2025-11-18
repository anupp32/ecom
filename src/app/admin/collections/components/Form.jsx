"use client";

import { getCollection } from "../../../../../lib/firestore/collections/read_server";
import {
  createNewCollection,
  updateCollection,
} from "../../../../../lib/firestore/collections/write";
import {
  useProduct,
  useProducts,
} from "../../../../../lib/firestore/products/read";
import { Button } from "@heroui/react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Form = () => {
  const [data, setData] = useState(null);
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { data: products } = useProducts({ pageLimit: 2000 });

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const fetchData = async () => {
    try {
      const res = await getCollection({ id });
      if (!res) {
        toast.error("Collection Not Found!");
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
      await createNewCollection({ data, image });
      toast.success("Successfully Created");
      setData(null);
      setImage(null);
      router.push(`/admin/collections`);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      await updateCollection({ data, image });
      toast.success("Successfully Updated");
      setData(null);
      setImage(null);
      router.push(`/admin/collections`);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-5 bg-white rounded-2xl p-6 w-full md:w-[480px] shadow-sm">
      <h1 className="text-lg font-semibold text-gray-800">
        {id ? "Update" : "Create"} Collection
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
            htmlFor="collection-image"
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
            id="collection-image"
            name="collection-image"
            type="file"
            className="border border-gray-300 px-4 py-2 rounded-lg w-full text-sm 
                       file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border 
                       file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
          />
        </div>

        {/* Title Input */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="collection-title"
            className="text-gray-600 text-sm font-medium"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="collection-title"
            name="collection-title"
            type="text"
            placeholder="Enter Title"
            value={data?.title ?? ""}
            onChange={(e) => handleData("title", e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-full 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Sub Title Input */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="collection-sub-title"
            className="text-gray-600 text-sm font-medium"
          >
            Sub Title <span className="text-red-500">*</span>
          </label>
          <input
            id="collection-sub-title"
            name="collection-sub-title"
            type="text"
            placeholder="Enter Sub Title"
            value={data?.subTitle ?? ""}
            onChange={(e) => handleData("subTitle", e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg w-full 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Selected Products */}
        {data?.products?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {data.products.map((productId) => (
              <ProductCard
                key={productId}
                productId={productId}
                setData={setData}
              />
            ))}
          </div>
        )}

        {/* Product Selector */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="collection-products"
            className="text-gray-600 text-sm font-medium"
          >
            Select Product <span className="text-red-500">*</span>
          </label>
          <select
            id="collection-products"
            name="collection-products"
            onChange={(e) => {
              setData((prev) => {
                let list = [...(prev?.products ?? [])];
                list.push(e.target.value);
                return { ...prev, products: list };
              });
            }}
            className="border border-gray-300 px-4 py-2 rounded-lg w-full 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Product</option>
            {products?.map((item) => (
              <option
                key={item?.id}
                disabled={data?.products?.includes(item?.id)}
                value={item?.id}
              >
                {item?.title}
              </option>
            ))}
          </select>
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

function ProductCard({ productId, setData }) {
  const { data: product } = useProduct({ productId });
  return (
    <div className="flex items-center gap-2 bg-blue-600 text-white px-3 py-1 rounded-full text-sm shadow-sm">
      <h2>{product?.title}</h2>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          setData((prev) => {
            const list = prev?.products?.filter((id) => id !== productId) ?? [];
            return { ...prev, products: list };
          });
        }}
        className="hover:text-red-200 transition"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export default Form;
