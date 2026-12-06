import React, { useState } from "react";
import Image from "next/image";
import EmiModal from "./EmiModal";
import EmiModalContent from "./EmiModalContent";

export default function EMI({ product }) {
  const [isOpen, setIsOpen] = useState(false);

  const emiItem = {
    id: "emi-available",
    label: "Details",
    value: "",
    iconSrc: "/product-details/emi.svg",
    isEmi: true,
  };

  return (
    <div className="w-full">
      <div className="flex gap-2 2xl:gap-3">
        <div
          key={emiItem.id}
          onClick={() => setIsOpen(true)}
          className="flex-1 bg-white lg:bg-[#E7E9EB] aspect-4/3 flex flex-col justify-center items-center gap-1 2xl:gap-3 rounded-2xl 2xl:rounded-2xl transition-hover duration-300 hover:shadow-md cursor-pointer"
        >
          {/* Top Row: Icon and Value */}
          <div className={`flex items-center justify-center gap-1 2xl:gap-2 w-full ${emiItem.isEmi ? "flex-row-reverse" : "flex-row"}`}>
            {/* Asset Box */}
            <div className="flex items-center justify-center">
              <Image
                src={emiItem.iconSrc}
                alt={emiItem.label}
                width={4000}
                height={4000}
                className={`${emiItem.id === "emi-available" ? "w-12 lg:w-14 2xl:w-18 mb-2 mt-2" : "w-6 lg:w-7 2xl:w-8"}`}
                priority
              />
            </div>

            {/* Numerical Value / Bold Text */}
            <span className={`text-xs 2xl:text-xl font-medium text-gray-700`}>{emiItem.value}</span>
          </div>

          {/* Bottom Row: Label */}
          <p className="text-[10px] lg:text-xs 2xl:text-sm font-medium text-gray-700 text-center tracking-tight">{emiItem.label}</p>
        </div>
      </div>

      {/* Render Modal */}
      <EmiModal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="p-4 lg:p-6 cursor-auto">
          <EmiModalContent product={product} />
        </div>
      </EmiModal>
    </div>
  );
}
