import React from "react";
import Image from "next/image";
import EMI from "./EMI/EMI";

export default function ProductBenefits({ product, productDetails }) {
  const benefits = [
    {
      id: "purchase-points",
      label: "Purchase Points",
      value: productDetails?.purchase_point,
      altText: 0,
      iconSrc: "/product-details/points.svg",
    },
    {
      id: "booking-money",
      label: "Booking Money",
      value: productDetails?.booking_amount,
      altText: "N/A",
      iconSrc: "/product-details/booking-mony-icon.svg",
    },
  ];
  // console.log("product:--", product);
  return (
    <div className="w-full">
      {/* Dynamic Flex Wrapper */}
      <div className="flex  gap-2 2xl:gap-3">
        {benefits.map((item) => (
          <div
            key={item.id}
            className="flex-1  bg-white lg:bg-[#E7E9EB] aspect-4/3 flex flex-col justify-center items-center gap-1 2xl:gap-3 rounded-2xl 2xl:rounded-2xl transition-hover duration-300 hover:shadow-md"
          >
            {/* Top Row: Icon and Value */}
            <div className="flex items-center justify-center gap-1 2xl:gap-2 w-full flex-row">
              {/* Asset Box - Maintained aspect ratio sizing instead of fixed widths */}
              <div className="flex items-center justify-center ">
                <Image
                  src={item.iconSrc}
                  alt={item.label}
                  width={4000}
                  height={4000}
                  className="w-6 lg:w-7 2xl:w-8"
                  priority
                />
              </div>

              {/* Numerical Value / Bold Text */}
              <span className={`text-xs 2xl:text-xl font-medium text-gray-700`}>
                {item.value || item?.altText}
              </span>
            </div>

            {/* Bottom Row: Label */}
            <p className="text-[10px] lg:text-xs 2xl:text-sm font-medium text-gray-700 text-center tracking-tight">
              {item.label}
            </p>
          </div>
        ))}
        <div className="w-[calc(33.33%-0.333rem)] cursor-pointer">
          <EMI product={product}></EMI>
        </div>
      </div>
    </div>
  );
}
