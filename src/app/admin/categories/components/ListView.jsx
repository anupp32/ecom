"use client";

import React, { useState } from "react";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useCategories } from "../../../../../lib/firestore/categories/read";
import { deleteCategory } from "../../../../../lib/firestore/categories/write";

const ListView = () => {
  const { data: categories, error, isLoading } = useCategories();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-40">Loading...</div>
    );

  if (error)
    return <div className="text-red-500 text-center py-4">{error}</div>;

  if (!categories || categories.length === 0)
    return (
      <div className="text-gray-500 text-center py-10">No categories yet</div>
    );

  return (
    <div className="flex-1 flex flex-col gap-4 md:pr-5 md:px-0 px-5">
      <h1 className="text-lg font-semibold">Categories</h1>
      <div className="flex flex-col gap-3">
        {categories.map((item, index) => (
          <Row key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
};

function Row({ item, index }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    setIsDeleting(true);
    try {
      await deleteCategory({ id: item.id });
      toast.success("Category deleted successfully");
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
    setIsDeleting(false);
  };

  const handleUpdate = () => router.push(`/admin/categories?id=${item.id}`);

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {/* Index & Image & Name */}
      <div className="flex items-center gap-6">
        <span className="text-gray-500 font-medium pl-2 w-6">{index + 1}.</span>
        <img
          src={item.imageURL}
          alt={item.name}
          className="h-12 w-12 object-cover rounded-lg"
        />
        <div>
          <h2 className="font-semibold text-[16px] text-gray-800">{item.name}</h2>
          {item.slug && (
            <p className="text-gray-500 text-[12px]">{item.slug}</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handleUpdate}
          isDisabled={isDeleting}
          isIconOnly
          size="sm"
        >
          <Edit2 size={16} />
        </Button>
        <Button
          onClick={handleDelete}
          isLoading={isDeleting}
          isDisabled={isDeleting}
          isIconOnly
          size="sm"
          color="danger"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  );
}

export default ListView;
