"use client";

import React from "react";

const ProductDescription = ({ productDetails }) => {
  return (
    <div className="">
      {productDetails?.long_description ? (
        <div
          className="bg-1 my-rounded p-4 lg:p-10"
          dangerouslySetInnerHTML={{ __html: productDetails?.long_description }}
        ></div>
      ) : (
        <div className="bg-1 rounded-xl lg:rounded-[40px] py-15 text-center text-gray-600">
          No Description available
        </div>
      )}
    </div>
  );
};

export default ProductDescription;
