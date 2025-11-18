"use client";

export default function Description({ data, handleData }) {
  return (
    <section className="flex flex-col gap-3 bg-white p-4 rounded-xl h-full">
      <h1 className="font-semibold">Description</h1>
      <textarea
        value={data?.description ?? ""}
        onChange={(e) => handleData("description", e.target.value)}
        placeholder="Enter your description here..."
        className="w-full h-64 p-3 border border-gray-300 rounded-xl focus:outline-none resize-none"
      />
    </section>
  );
}
