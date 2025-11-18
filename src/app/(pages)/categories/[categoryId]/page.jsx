import { ProductCard } from "@/app/components/Products";
import { getProductsByCategory } from "../../../../../lib/firestore/products/read_server";
import { getCategory } from "../../../../../lib/firestore/categories/read_server";

export default async function Page({ params }) {
  const { categoryId } = params;
  const category = await getCategory({ id: categoryId });
  const products = await getProductsByCategory({ categoryId: categoryId });

  return (
    <main className="flex justify-center p-5 md:px-5 md:py-5 w-full">
      <div className="flex flex-col gap-3 max-w-[1500px] p-5">
        <h1 className="text-center font-semibold text-3xl">{category.name}</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-self-center justify-center items-center gap-6">
          {products?.map((item) => (
            <ProductCard product={item} key={item?.id} />
          ))}
        </div>
      </div>
    </main>
  );
}
