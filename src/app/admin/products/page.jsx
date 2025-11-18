"use client";

import React from "react";
import Link from "next/link";
import ListView from "./components/ListView";

const Page = () => {
  return (
    <main className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-5 pr-5">
        <h1 className="text-xl font-semibold text-gray-800">Products</h1>
        <Link href="/admin/products/form">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition-all">
            Create New Product
          </button>
        </Link>
      </div>
      <ListView />
    </main>
  );
};

export default Page;
