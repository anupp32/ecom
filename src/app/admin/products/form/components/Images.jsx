// export default function Images({
//   data,
//   setFeatureImage,
//   featureImage,
//   imageList,
//   setImageList,
// }) {
//   return (
//     <section className="flex flex-col gap-3 bg-white p-4 rounded-xl">
//       <h1 className="font-semibold">Images</h1>
//       <div className="flex flex-col gap-1">
//         {data?.featureImageURL && !featureImage && (
//           <div className="flex justify-center">
//             <img
//               className="h-20 object-cover rounded-lg"
//               src={data?.featureImageURL}
//               alt=""
//             />
//           </div>
//         )}
//         {featureImage && (
//           <div className="flex justify-center">
//             <img
//               className="h-20 object-cover rounded-lg"
//               src={URL.createObjectURL(featureImage)}
//               alt=""
//             />
//           </div>
//         )}
//         <label
//           className="text-gray-500 text-xs"
//           htmlFor="product-feature-image"
//         >
//           Feature Image <span className="text-red-500">*</span>{" "}
//         </label>
//         <input
//           type="file"
//           id="product-feature-image"
//           name="product-feature-image"
//           onChange={(e) => {
//             if (e.target.files.length > 0) {
//               setFeatureImage(e.target.files[0]);
//             }
//           }}
//           className="border px-4 py-2 rounded-lg w-full outline-none"
//         />
//       </div>
//       <div className="flex flex-col gap-1">
//         {imageList?.length === 0 && data?.imageList?.length != 0 && (
//           <div className="flex flex-wrap gap-3">
//             {data?.imageList?.map((item) => {
//               return (
//                 <img
//                   className="w-20 object-cover rounded-lg"
//                   src={item}
//                   alt=""
//                 />
//               );
//             })}
//           </div>
//         )}
//         {imageList?.length > 0 && (
//           <div className="flex flex-wrap gap-3">
//             {imageList?.map((item) => {
//               return (
//                 <img
//                   className="w-20 object-cover rounded-lg"
//                   src={URL.createObjectURL(item)}
//                   alt=""
//                 />
//               );
//             })}
//           </div>
//         )}
//         <label className="text-gray-500 text-xs" htmlFor="product-images">
//           Images <span className="text-red-500">*</span>{" "}
//         </label>
//         <input
//           type="file"
//           id="product-images"
//           name="product-images"
//           multiple
//           onChange={(e) => {
//             const newFiles = [];
//             for (let i = 0; i < e.target.files.length; i++) {
//               newFiles.push(e.target.files[i]);
//             }
//             setImageList(newFiles);
//           }}
//           className="border px-4 py-2 rounded-lg w-full outline-none"
//         />
//       </div>
//     </section>
//   );
// }

export default function Images({
  data,
  setFeatureImage,
  featureImage,
  imageList,
  setImageList,
}) {
  return (
    <section className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-sm">
      <h1 className="font-semibold text-lg border-b pb-2">Images</h1>

      {/* Feature Image */}
      <div className="flex flex-col gap-3">
        <label
          htmlFor="product-feature-image"
          className="text-sm font-medium text-gray-700"
        >
          Feature Image <span className="text-red-500">*</span>
        </label>

        <div className="flex justify-center">
          {featureImage ? (
            <img
              src={URL.createObjectURL(featureImage)}
              alt="Feature"
              className="h-28 w-auto object-cover rounded-lg shadow"
            />
          ) : data?.featureImageURL ? (
            <img
              src={data.featureImageURL}
              alt="Feature"
              className="h-28 w-auto object-cover rounded-lg shadow"
            />
          ) : (
            <div className="h-28 w-28 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg text-gray-400">
              No Image
            </div>
          )}
        </div>

        <input
          type="file"
          id="product-feature-image"
          name="product-feature-image"
          onChange={(e) => {
            if (e.target.files.length > 0) {
              setFeatureImage(e.target.files[0]);
            }
          }}
          className="border border-gray-300 px-4 py-2 rounded-lg w-full text-sm 
               file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border 
               file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
        />
      </div>

      {/* Additional Images */}
      <div className="flex flex-col gap-3">
        <label
          htmlFor="product-images"
          className="text-sm font-medium text-gray-700"
        >
          Additional Images <span className="text-red-500">*</span>
        </label>

        <div className="flex flex-wrap gap-3">
          {imageList?.length > 0
            ? imageList.map((item, idx) => (
                <img
                  key={idx}
                  src={URL.createObjectURL(item)}
                  alt={`Preview ${idx}`}
                  className="w-24 h-24 object-cover rounded-lg shadow"
                />
              ))
            : data?.imageList?.map((item, idx) => (
                <img
                  key={idx}
                  src={item}
                  alt={`Preview ${idx}`}
                  className="w-24 h-24 object-cover rounded-lg shadow"
                />
              ))}
        </div>

        <input
          type="file"
          id="product-images"
          name="product-images"
          multiple
          onChange={(e) => {
            const newFiles = [];
            for (let i = 0; i < e.target.files.length; i++) {
              newFiles.push(e.target.files[i]);
            }
            setImageList(newFiles);
          }}
          className="border border-gray-300 px-4 py-2 rounded-lg w-full text-sm 
               file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border 
               file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
        />
      </div>
    </section>
  );
}
