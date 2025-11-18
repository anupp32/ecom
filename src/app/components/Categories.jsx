// "use client";

// import Link from "next/link";
// import Slider from "react-slick";

// export default function Categories({ categories }) {
//   var settings = {
//     dots: true,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 6,
//     slidesToScroll: 6,
//     initialSlide: 0,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 4,
//           slidesToScroll: 4,
//           infinite: true,
//           dots: true,
//         },
//       },
//       {
//         breakpoint: 600,
//         settings: {
//           slidesToShow: 3,
//           slidesToScroll: 3,
//           initialSlide: 3,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 2,
//         },
//       },
//     ],
//   };

//   if (categories.length === 0) {
//     return <></>;
//   }

//   return (
//     <div className="flex flex-col gap-8 justify-center overflow-hidden md:p-10 p-5">
//       <div className="flex justify-center w-full">
//         <h1 className="text-lg font-semibold">Shop By Category</h1>
//       </div>
//       <Slider {...settings}>
//         {(categories?.length <= 2
//           ? [...categories, ...categories, ...categories]
//           : categories
//         )?.map((category) => {
//           return (
//             <Link href={`/categories/${category?.id}`}>
//               <div className="px-2">
//                 <div className="flex flex-col gap-2 items-center justify-center">
//                   <div className="md:h-32 md:w-32 h-24 w-24 rounded-full md:p-5 p-2 border overflow-hidden">
//                     <img src={category?.imageURL} alt="" />
//                   </div>
//                   <h1 className="font-semibold">{category?.name}</h1>
//                 </div>
//               </div>
//             </Link>
//           );
//         })}
//       </Slider>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Categories({ categories }) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          initialSlide: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  };

  if (!categories || categories.length === 0) {
    return <></>;
  }

  return (
    <div className="flex flex-col gap-8 justify-center overflow-hidden md:p-10 p-5 bg-white">
      {/* Heading */}
      <div className="flex justify-center w-full">
        <h1 className="text-2xl font-semibold text-gray-800">
          Shop By Category
        </h1>
      </div>

      {/* Slider */}
      <Slider {...settings}>
        {(categories?.length <= 2
          ? [...categories, ...categories, ...categories]
          : categories
        )?.map((category) => (
          <Link href={`/categories/${category?.id}`} key={category?.id}>
            <div className="px-2">
              <div className="flex flex-col gap-2 items-center justify-center group cursor-pointer transition-transform duration-200 hover:scale-105">
                <div className="md:h-32 md:w-32 h-24 w-24 rounded-full md:p-5 p-2 border-2 border-black overflow-hidden bg-gray-50 shadow-sm group-hover:shadow-md">
                  <img
                    src={category?.imageURL}
                    alt={category?.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h1 className="font-medium text-sm text-gray-700 text-center">
                  {category?.name}
                </h1>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </div>
  );
}
