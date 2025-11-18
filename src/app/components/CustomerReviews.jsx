// import { Rating } from "@mui/material";

// export default function CustomerReviews() {
//   const list = [
//     {
//       name: "Glenn Maxwell",
//       message:
//         "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, hic optio? Nihil, qui laboriosam cupiditate dolorum doloremque ipsam officiis? Laudantium labore at debitis dolorum nobis magni, vel id libero dolores officia nulla?",
//       rating: 4.5,
//       imagePath: "/public/images/person1.png",
//     },
//     {
//       name: "Rick James",
//       message:
//         "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, hic optio? Nihil, qui laboriosam cupiditate dolorum doloremque ipsam officiis? Laudantium labore at debitis dolorum nobis magni, vel id libero dolores officia nulla?",
//       rating: 4.5,
//       imagePath: "/public/images/person2.png",
//     },
//     {
//       name: "Joe Miller",
//       message:
//         "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, hic optio? Nihil, qui laboriosam cupiditate dolorum doloremque ipsam officiis? Laudantium labore at debitis dolorum nobis magni, vel id libero dolores officia nulla?",
//       rating: 4.5,
//       imagePath: "/public/images/person3.png",
//     },
//     {
//       name: "Vincent van Gough",
//       message:
//         "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, hic optio? Nihil, qui laboriosam cupiditate dolorum doloremque ipsam officiis? Laudantium labore at debitis dolorum nobis magni, vel id libero dolores officia nulla?",
//       rating: 4.5,
//       imagePath: "/public/images/person4.png",
//     },
//   ];

//   return (
//     <section className="flex justify-center">
//       <div className="w-full p-5 md:max-w-[1200px] grid-cols-1 md:grid-cols-3 gap-4">
//         {list?.map((item) => {
//           return (
//             <div>
//               <img
//                 src={item?.imagePath}
//                 className="h-32 w-32 rounded-full object-cover"
//                 alt=""
//               />
//               <h1>{item?.name}</h1>
//               <Rating
//                 name="customer-rating"
//                 defaultValue={item?.rating}
//                 precision={item?.rating}
//                 size="small"
//                 readOnly
//               />
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }

import { Rating } from "@mui/material";

export default function CustomerReviews() {
  const list = [
    {
      name: "Glenn Maxwell",
      message: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
      rating: 4.5,
      imagePath: "/images/person1.png",
    },
    {
      name: "Rick James",
      message: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
      rating: 4.5,
      imagePath: "/images/person2.png",
    },
    {
      name: "Joe Miller",
      message: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
      rating: 4.5,
      imagePath: "/images/person3.png",
    },
    {
      name: "Vincent van Gough",
      message: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
      rating: 4.5,
      imagePath: "/images/person4.png",
    },
  ];

  return (
    <section className="flex flex-col items-center py-10">
      <h1 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
        Our Customer Reviews
      </h1>
      <div className="w-full p-5 md:max-w-[1200px] grid grid-cols-2 md:grid-cols-4 gap-6">
        {list.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-2 p-4 rounded-lg items-center bg-white shadow-md"
          >
            <img
              src={item.imagePath}
              className="h-32 w-32 md:h-40 md:w-40 rounded-full object-cover"
              alt={item.name}
            />
            <h2 className="text-sm md:text-base font-semibold">{item.name}</h2>
            <Rating
              name={`customer-rating-${idx}`}
              value={item.rating}
              precision={0.5}
              size="small"
              readOnly
            />
            <p className="text-xs md:text-sm text-gray-500 text-center">
              {item?.message}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
