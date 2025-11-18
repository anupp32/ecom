"use client";

import React from "react";
import Slider from "react-slick";
import Link from "next/link";
import { Button } from "@heroui/react";
import FavoriteButton from "./FavoriteButton";
import AddToCartButton from "./AddToCartButton";

const FeaturedProductSlider = ({ featuredProducts }) => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="w-screen overflow-hidden">
      <Slider {...settings}>
        {featuredProducts?.map((product) => (
          <div key={product?.id}>
            <div className="flex flex-col md:flex-row gap-6 bg-[#f8f8f8] p-6 md:px-20 md:py-16 w-full items-center">
              {/* Product Image - First on mobile, right on desktop */}
              <div className="order-1 md:order-2 flex justify-center md:justify-end w-full md:w-1/2">
                <Link href={`/products/${product?.id}`}>
                  <img
                    className="h-64 md:h-[25rem] object-contain"
                    src={product?.featureImageURL}
                    alt={product?.title}
                  />
                </Link>
              </div>

              {/* Product Info */}
              <div className="order-2 md:order-1 flex-1 flex flex-col gap-6 text-center md:text-left">
                <h2 className="text-gray-500 text-sm tracking-widest uppercase">
                  New Arrival
                </h2>

                <Link href={`/products/${product?.id}`}>
                  <h1 className="text-2xl md:text-4xl font-semibold">
                    {product?.title}
                  </h1>
                </Link>

                <p className="text-sm md:text-base text-gray-500 max-w-md mx-auto md:mx-0 line-clamp-4">
                  {product?.shortDescription}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <Link href={`/checkout?type=buynow&productId=${product?.id}`}>
                    <button className="bg-[#007bff] text-white px-6 py-2 text-medium rounded-lg shadow-md hover:bg-[#0069d9] transition">
                      Buy Now
                    </button>
                  </Link>
                  <AddToCartButton productId={product?.id} type={"large"} />
                  <FavoriteButton productId={product?.id} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default FeaturedProductSlider;

// "use client";

// import React from "react";
// import Slider from "react-slick";
// import { Heart } from "lucide-react";
// import { Button } from "@heroui/react";

// const FeaturedProductSlider = ({ featuredProducts }) => {
//   var settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//   return (
//     <div className="w-screen overflow-hidden">
//       <Slider {...settings}>
//         {featuredProducts?.map((product, i) => (
//           <div key={i}>
//             <div className="flex flex-col md:flex-row items-center gap-6 bg-[#f8f8f8] p-6 md:px-20 md:py-20 w-full">
//               {/* LEFT: Product Info */}
//               <div className="flex-1 flex flex-col gap-4 text-center md:text-left">
//                 <h2 className="text-gray-500 text-sm md:text-base">
//                   NEW ARRIVAL
//                 </h2>
//                 <h1 className="text-2xl md:text-4xl font-semibold">
//                   {product?.title}
//                 </h1>
//                 <p className="text-xs md:text-sm text-gray-500 max-w-md mx-auto md:mx-0 line-clamp-4">
//                   {product?.shortDescription}
//                 </p>

//                 <div className="flex justify-center md:justify-start gap-4 flex-wrap">
//                   <Button className="bg-[#007bff] text-white px-4 py-2 text-sm md:text-base">
//                     Buy Now
//                   </Button>
//                   <Button className="border-[#007bff] border-2 bg-white text-[#007bff] px-4 py-2 text-sm md:text-base">
//                     Add to Cart
//                   </Button>
//                   <Button
//                     isIconOnly
//                     className="border-red-500 border-2 bg-white text-red-500 rounded-full"
//                   >
//                     <Heart size={18} />
//                   </Button>
//                 </div>
//               </div>

//               {/* RIGHT: Product Image */}
//               <div className="flex-1 flex justify-center">
//                 <img
//                   className="max-h-[20rem] md:max-h-[25rem] object-contain"
//                   src={product?.featureImageURL}
//                   alt={product?.title || "Product"}
//                 />
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default FeaturedProductSlider;
