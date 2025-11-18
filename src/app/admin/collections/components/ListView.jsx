"use client";

import { useCollections } from "../../../../../lib/firestore/collections/read";
import { deleteCollection } from "../../../../../lib/firestore/collections/write";
import { Button } from "@heroui/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const ListView = () => {
  const { data: collections, error, isLoading } = useCollections();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-40">Loading...</div>
    );

  if (error)
    return <div className="text-red-500 text-center py-4">{error}</div>;

  if (!collections || collections.length === 0)
    return (
      <div className="text-gray-500 text-center py-10">No collections yet</div>
    );

  return (
    <div className="flex-1 flex flex-col gap-4 md:pr-5 md:px-0 px-5">
      <h1 className="text-lg font-semibold">Collections</h1>
      <div className="flex flex-col gap-3">
        {collections.map((item, index) => (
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
    if (!confirm("Are you sure you want to delete this collection?")) return;

    setIsDeleting(true);
    try {
      await deleteCollection({ id: item.id });
      toast.success("Collection deleted successfully");
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
    setIsDeleting(false);
  };

  const handleUpdate = () => router.push(`/admin/collections?id=${item.id}`);

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {/* Index & Image & Title */}
      <div className="flex items-center gap-6">
        <span className="text-gray-500 font-medium pl-2 w-6">{index + 1}.</span>
        <img
          src={item.imageURL}
          alt={item.title}
          className="h-12 w-12 object-cover rounded-lg"
        />
        <div>
          <h2 className="font-semibold text-[16px] text-gray-800">
            {item.title}
          </h2>
          <p className="text-gray-500 text-[12px]">
            {item.products?.length || 0} Products
          </p>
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
