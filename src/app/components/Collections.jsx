"use client";

import Link from "next/link";
import Slider from "react-slick";

export default function Collections({ collections }) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  if (!collections || collections.length === 0) {
    return null;
  }

  const data =
    collections.length <= 2
      ? [...collections, ...collections, ...collections]
      : collections;

  return (
    <div className="overflow-hidden md:p-10 p-8">
      <Slider {...settings}>
        {data.map((collection) => (
          <div key={collection.id} className="px-2">
            <div className="flex flex-col md:flex-row items-center gap-6 bg-gradient-to-br from-[#d9e6f0] to-[#d0edf4] p-6 md:p-8 w-full rounded-2xl shadow-md h-full">
              {/* Left: Text */}
              <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
                <h1 className="text-lg md:text-2xl font-semibold text-gray-800">
                  {collection?.title}
                </h1>
                <p className="text-gray-600 text-sm max-w-sm mx-auto md:mx-0 line-clamp-2">
                  {collection?.subTitle}
                </p>
                <div className="flex justify-center md:justify-start">
                  <Link href={`/collections/${collection?.id}`}>
                    <button className="bg-blue-500 hover:bg-blue-600 transition text-white text-sm md:text-base px-5 py-2 rounded-lg shadow-sm">
                      SHOP NOW
                    </button>
                  </Link>
                </div>
              </div>

              {/* Right: Image */}
              <div className="flex-1 flex justify-center">
                <img
                  className="max-h-[7rem] md:max-h-[11rem] object-contain drop-shadow"
                  src={collection?.imageURL}
                  alt={collection?.title || "Collection"}
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

// "use client";

// import Link from "next/link";
// import Slider from "react-slick";

// export default function Collections({ collections }) {
//   var settings = {
//     dots: true,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 2,
//     slidesToScroll: 2,
//     initialSlide: 0,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 2,
//           infinite: true,
//           dots: true,
//         },
//       },
//       {
//         breakpoint: 600,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 2,
//           initialSlide: 2,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1,
//         },
//       },
//     ],
//   };

//   if (collections.length === 0) {
//     return <></>;
//   }

//   return (
//     <div className="overflow-hidden md:p-10 p-5">
//       <Slider {...settings}>
//         {(collections?.length <= 2
//           ? [...collections, ...collections, ...collections]
//           : collections
//         )?.map((collection) => {
//           return (
//             <div className="px-2">
//               <div className="flex gap-4 bg-gradient-to-tr to-[#d9e2f1] from-[#cce7f5] p-7 w-full rounded-xl h-full">
//                 <div className="w-full flex flex-col gap-2">
//                   <div className="flex flex-col gap-4">
//                     <h1 className="md:text-lg text-base font-semibold">
//                       {collection?.title}
//                     </h1>
//                     <h1 className="text-gray-600 text-xs md:text-sm max-w-96 line-clamp-2">
//                       {collection?.subTitle}
//                     </h1>
//                   </div>
//                   <div className="flex gap-4">
//                     <Link href={`/collections/${collection?.id}`}>
//                       <button className="bg-blue-500 text-white text-xs md:text-sm px-4 py-2 rounded-lg">
//                         SHOP NOW
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//                 <div className="w-full">
//                   <img
//                     className="h-[4rem] md:h-[9rem]"
//                     src={collection?.imageURL}
//                     alt={collection?.title}
//                   />
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </Slider>
//     </div>
//   );
// }
