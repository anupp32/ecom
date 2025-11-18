import React from "react";
import { getCategory } from "../../../../../../lib/firestore/categories/read_server";
import { getBrand } from "../../../../../../lib/firestore/brands/read_server";
import { Button } from "@heroui/react";
import { Heart } from "lucide-react";
import Link from "next/link";

const Details = ({ product }) => {
  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex gap-3">
        <Category categoryId={product?.categoryId} />
        <Brand brandId={product?.brandId} />
      </div>
      <h1 className="font-semibold md:text-3xl text-xl">{product?.title}</h1>
      <h2 className="text-gray-400 text-sm md:line-clamp-4 line-clamp-3">
        {product?.shortDescription}
      </h2>
      <h3 className="text-green-500 font-semibold">
        {product?.salePrice}{" "}
        <span className="line-through text-gray-400">{product?.price}</span>
      </h3>
      <div className="flex flex-wrap items-center gap-5">
        <Button variant="solid" className="bg-[#007bff] text-white">
          Buy Now
        </Button>
        <Button variant="bordered" className="border-[#007bff] text-[#007bff]">
          Add to Cart
        </Button>
        <Button variant="bordered" isIconOnly color="danger">
          <Heart size={15} />
        </Button>
      </div>
      <div className="flex flex-col gap-2 py-5">
        <div
          className="text-gray-600"
          dangerouslySetInnerHTML={{ __html: product?.description ?? "" }}
        ></div>
      </div>
    </div>
  );
};

export default Details;

async function Category({ categoryId }) {
  const category = await getCategory({ id: categoryId });
  return (
    <Link href={`/categories/${categoryId}`}>
      <div className="flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full">
        <img className="h-5 w-5" src={category?.imageURL} alt="" />
        <h4 className="text-sm font-semibold">{category?.name}</h4>
      </div>
    </Link>
  );
}

async function Brand({ brandId }) {
  const brand = await getBrand({ id: brandId });
  return (
    <div className="flex items-center gap-2 bg-green-100 px-3 py-1 rounded-full">
      <img className="h-5 w-5" src={brand?.imageURL} alt="" />
      <h4 className="text-sm font-semibold">{brand?.name}</h4>
    </div>
  );
}
