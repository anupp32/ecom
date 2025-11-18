"use client";

import React from "react";
import { useState } from "react";

const Images = ({ imageList }) => {
  const [selectedImage, setSelectedImage] = useState(imageList[0]);
  if (imageList?.length === 0) {
    return <></>;
  }

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex justify-center w-full">
        <img
          className="w-full object-contain h-[250px] md:h[280px]"
          src={selectedImage}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {imageList?.map((item) => {
          return (
            <div
              onClick={() => {
                setSelectedImage(item);
              }}
              className="w-[100px] p-2"
            >
              <img className=" object-cover" src={item} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Images;
