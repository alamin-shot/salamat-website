import React, { useState, useEffect } from "react";

const PricingSelector = ({
  productDetails,
  quantity,
  setQuantity,
  selectedCare,
}) => {
  const [selectedOption, setSelectedOption] = useState("regular");

  const basePriceWithoutCare = productDetails?.regular_price || 0;
  const baseFinalPrice =
    productDetails?.final_price || productDetails?.regular_price || 0;
  const discountAmount = productDetails?.discount_amount || 0;

  const hasCare = Boolean(selectedCare?.care_id);
  const actualCareAmount = hasCare ? selectedCare?.amount || 0 : 0;

  const hasOffer =
    basePriceWithoutCare > 0 &&
    basePriceWithoutCare !== baseFinalPrice &&
    baseFinalPrice > 0;

  const offerPrice = baseFinalPrice + actualCareAmount;
  const regularPrice = basePriceWithoutCare + actualCareAmount;

  const discountPercent =
    basePriceWithoutCare > 0
      ? Math.round(
          ((basePriceWithoutCare - baseFinalPrice) / basePriceWithoutCare) *
            100,
        )
      : 0;

  useEffect(() => {
    if (hasOffer) {
      setSelectedOption("offer");
    } else {
      setSelectedOption("regular");
    }
  }, [hasOffer, hasCare]);

  const CardWrapper = ({ children, active, disabled }) => {
    const baseStyles =
      "relative flex flex-col items-center justify-center rounded-xl lg:rounded-[20px] transition-all w-full py-2.5 lg:py-4 2xl:py-7";

    const stateStyles =
      active && !disabled
        ? "bg-linear-to-r from-[#FF8D28] to-[#02A98E] border-transparent text-white [&_*]:text-white shadow-md"
        : "bg-[#E7E9EB] border-slate-300 text-slate-700";

    const disabledStyles = disabled
      ? "cursor-not-allowed opacity-50"
      : "cursor-default opacity-100";

    return (
      <div className={`${baseStyles} ${stateStyles} ${disabledStyles}`}>
        {active && !disabled && (
          <div className="absolute inset-[-2px] -z-10 rounded-xl lg:rounded-[22px] bg-linear-to-r from-[#FF8D28] to-[#02A98E] opacity-40 blur-[4px]" />
        )}
        <div className="flex items-center gap-2 z-10">{children}</div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-2 gap-3 lg:gap-4 pb-1 lg:pb-0">
      {/* Offer Price Card */}
      <CardWrapper active={selectedOption === "offer"} disabled={!hasOffer}>
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center
          ${!hasOffer ? "border-gray-400" : selectedOption === "offer" ? "border-secondary" : "border-gray-400"}`}
        >
          {selectedOption === "offer" && hasOffer && (
            <div className="w-2 h-2 bg-secondary rounded-full" />
          )}
        </div>
        <div className="flex flex-col">
          {!hasOffer ? (
            <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-700">
              No Offer
            </span>
          ) : (
            <>
              <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-700">
                Offer Price: {offerPrice.toLocaleString()}৳
              </span>
              {discountPercent > 0 && (
                <span className="text-[10px] text-green-600">
                  Save {discountPercent}%
                </span>
              )}
              {hasCare && (
                <span className="text-[10px] text-blue-600 leading-tight">
                  Includes Care: +{actualCareAmount.toLocaleString()}৳
                </span>
              )}
            </>
          )}
        </div>
      </CardWrapper>

      {/* Regular Price Card */}
      <CardWrapper active={selectedOption === "regular"} disabled={false}>
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedOption === "regular" ? "border-secondary" : "border-gray-400"}`}
        >
          {selectedOption === "regular" && (
            <div className="w-2 h-2 bg-secondary rounded-full" />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold text-gray-800">
            Regular Price: {regularPrice.toLocaleString()}৳
          </span>
          {!hasCare && (
            <span className="text-[10px] text-gray-500 leading-tight">
              Cash/Card/EMI
            </span>
          )}
          {hasCare && (
            <>
              <span className="text-[10px] text-green-600 leading-tight">
                Includes Tekzo Care
              </span>
              <span className="text-[10px] text-gray-500 leading-tight">
                Care: +{actualCareAmount.toLocaleString()}৳
              </span>
            </>
          )}
        </div>
      </CardWrapper>

      {/* Discount Amount Card */}
      <div className="hidden bg-[#E7E9EB] lg:flex items-center justify-center rounded-[20px] py-2.5 lg:py-4 2xl:py-7">
        <span className="text-sm 2xl:text-base font-bold text-secondary">
          Discount Amount: {discountAmount.toLocaleString()}৳
        </span>
      </div>

      {/* Quantity Selector — locked at 1 for pre-owned (unique items) */}
      <div
        className="hidden bg-[#E7E9EB] lg:flex items-center justify-between px-6 rounded-[20px] py-2.5 lg:py-4 2xl:py-7"
        title="Sorry! You can't buy more than 1 product at a time."
      >
        <button className="text-2xl font-light text-gray-600 hover:text-black px-2 cursor-not-allowed">
          -
        </button>
        <span className="text-2xl font-medium text-blue-500">{quantity}</span>
        <button className="text-2xl font-light text-gray-600 hover:text-black px-2 cursor-not-allowed">
          +
        </button>
      </div>
    </div>
  );
};

export default PricingSelector;
