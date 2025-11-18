// "use client";

// import Link from "next/link";
// import Slider from "react-slick";

// export default function Brands({ brands }) {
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

//   if (brands.length === 0) {
//     return <></>;
//   }

//   return (
//     <div className="flex flex-col gap-8 justify-center overflow-hidden md:p-10 p-5">
//       <div className="flex justify-center w-full"></div>
//       <Slider {...settings}>
//         {(brands?.length <= 2
//           ? [...brands, ...brands, ...brands]
//           : brands
//         )?.map((brand) => {
//           return (
//             <div className="px-2">
//               <div className="flex flex-col gap-2 items-center justify-center">
//                 <div className="md:h-32 md:w-32 h-24 w-24 rounded-lg md:p-5 p-2 border overflow-hidden">
//                   <img src={brand?.imageURL} alt="" />
//                 </div>
//               </div>
//             </div>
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

export default function Brands({ brands }) {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4, slidesToScroll: 4, dots: true },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 3, slidesToScroll: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2, slidesToScroll: 2 },
      },
    ],
  };

  if (!brands || brands.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-8 justify-center overflow-hidden md:p-10 p-5">
      <Slider {...settings}>
        {(brands.length <= 2 ? [...brands, ...brands, ...brands] : brands)?.map(
          (brand, index) => (
            <div key={index} className="px-2">
              <div className="flex flex-col gap-2 items-center justify-center">
                <div className="md:h-40 h-24 rounded-xl p-4 hover:scale-105 transition-all flex items-center justify-center overflow-hidden">
                  <img
                    src={brand?.imageURL}
                    alt={brand?.name || "Brand"}
                    className="object-contain max-h-full max-w-full"
                  />
                </div>
              </div>
            </div>
          )
        )}
      </Slider>
    </div>
  );
}
