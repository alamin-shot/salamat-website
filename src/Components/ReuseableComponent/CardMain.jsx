"use client";

import Image from "next/image";
import { MdArrowForwardIos } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
import CartModal from "./CartModal";
import { useRouter } from "next/navigation";
import PreFetchLink from "./CustomUIComponent/PreFetchLink";

const CardMain = ({
  name,
  category,
  badge,
  currentPrice,
  originalPrice,
  discountPercentage,
  rating,
  image,
  isStock,
  status,
  btnClick,
  productData,
  link,
  from,
  quantity,
  preOwned,
  brandName,
  brandLink,
  categoryLink,
  fromCategory,
  categoryName,
  offerLink,
  offerName,
  categoryPageLink,
  categoryPageName,
  product,
  priceRange,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  currentPrice = Math.trunc(Number(currentPrice) || 0);
  originalPrice = Math.trunc(Number(originalPrice) || 0);

  const calculateDiscount = (original, current) => {
    if (!original || !current || original <= current) return null;

    const discount = ((original - current) / original) * 100;

    return discount.toFixed(2);
  };

  const router = useRouter();
  // Usage within your component:
  const discountPercentageCalc = calculateDiscount(originalPrice, currentPrice);

  const showCoupon = !(from === "preOwned" || badge);
  return (
    <div className="rounded-2xl xl:rounded-4xl bg-[#F3F2F7] group flex flex-col">
      {" "}
      {/* Image + category/badge overlay */}
      <div className="relative block ">
        {product?.official_warranty && (
          <Image
            src={"/official_warranty.svg"}
            alt="warranty logo"
            width={4000}
            height={3000}
            priority={false}
            className="w-11 lg:w-[80px] 2xl:w-[100px] absolute top-1.5 right-1.5 lg:top-4 lg:right-4 z-10"
          />
        )}

        {product?.purchase_point && (
          <div className="absolute top-1.5 left-1.5 lg:top-4 lg:left-4 z-10 flex items-start gap-0.5 lg:gap-1 2xl:gap-1.5">
            <Image
              src={"/pointCardLogo.svg"}
              alt="warranty logo"
              width={4000}
              height={3000}
              priority={false}
              className="w-3 lg:w-5 2xl:w-6 "
            />
            <div className="">
              <p className="text-[6px] lg:text-[11px] 2xl:text-[13px] text-gray-700 leading-1.5 lg:leading-2 2xl:leading-2.5 2xl:mt-px">
                Get
              </p>
              <p className="text-[6px] lg:text-[12px] 2xl:text-[13px] text-gray-700 font-semibold">
                {product?.purchase_point} Points
              </p>
            </div>
          </div>
        )}

        <div className="relative w-full aspect-square overflow-hidden flex items-center rounded-t-xl md:rounded-t-2xl xl:rounded-t-4xl">
          <PreFetchLink
            href={`/${from === "preOwned" ? "used-device" : "product"}/${link}`}
            className="relative w-full  flex items-center justify-center p-3.5 lg:p-0"
          >
            <Image
              src={image}
              alt={name}
              width={4000}
              height={3000}
              priority={false}
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 25vw, 20vw"
              className={`${from === "preOwned" ? "w-full" : "w-[90%] xl:w-[70%] "} h-auto object-contain transition-transform duration-200 group-hover:scale-105 ease-in-out`}
            />
          </PreFetchLink>
        </div>
        <div
          className={`relative rounded-b-xl lg:rounded-b-3xl flex justify-between items-center text-[10px] lg:text-xs xl:text-sm w-full bg-[#DCDEE3] px-2 lg:px-4 h-6 lg:h-10 xl:h-12 text-secondary`}
        >
          {product?.gift && (
            <div className="absolute -top-[67%] lg:-top-[62%] 2xl:-top-[63%] rounded-tr-lg lg:rounded-tr-2xl left-0 bg-[#DCDEE3]  text-orange-500 text-[7px] lg:text-[10px] 2xl:text-[11px] font-medium px-1.5 lg:px-2.5 py-0.5 lg:py-1.5 pr-2 lg:pr-4 tracking-wide uppercase">
              With Amazing Gift
            </div>
          )}
          {fromCategory && (
            <PreFetchLink
              href={`/brands/${categoryLink.toLowerCase()}`}
              className="capitalize hover:text-orange-500"
            >
              {categoryName}
            </PreFetchLink>
          )}

          {from === "offer" && (
            <PreFetchLink
              href={`/brands/${offerLink.toLowerCase()}`}
              className="capitalize hover:text-orange-500"
            >
              {offerName}
            </PreFetchLink>
          )}

          {from === "categories" && categoryPageLink && (
            <PreFetchLink
              href={`/brands/${categoryPageLink}`}
              className="capitalize hover:text-orange-500"
            >
              {categoryPageName}
            </PreFetchLink>
          )}

          {brandLink && (
            <PreFetchLink
              href={`/categories/${brandLink.toLowerCase()}`}
              className="capitalize hover:text-orange-500"
            >
              {brandName}
            </PreFetchLink>
          )}
          {category && (
            <PreFetchLink
              href={`/categories/${categoryLink}`}
              className="capitalize hover:text-orange-500"
            >
              {category}
            </PreFetchLink>
          )}

          {badge && (
            <span className="bg-primary text-white text-[8px] lg:text-xs px-2 py-px rounded">
              {badge}
            </span>
          )}

          {from === "preOwned" && quantity !== undefined && (
            <div className="flex justify-between items-center  w-full">
              <p>Smartphone</p>
              <div className="">
                Quantity: <span className="font-semibold">{quantity}</span>
              </div>
            </div>
          )}

          {/* coupon cui */}
          {showCoupon && product?.coupon && (
            <span className="bg-gray-600/70 text-white text-[8px] lg:text-xs px-2 py-0.5 lg:py-1 rounded">
              Coupon: Get {product?.coupon?.amount} OFF
            </span>
          )}
        </div>
      </div>
      {/* Card content */}
      <div className="p-1.5 lg:p-2.5 xl:p-3 text-gray-700 relative flex flex-col flex-1">
        <PreFetchLink
          className="cursor-pointer flex flex-col flex-1"
          href={`/${from === "preOwned" ? "used-device" : "product"}/${link}`}
        >
          <h3 className="text-xs lg:text-base xl:text-xl line-clamp-1 pb-1 lg:pb-2">
            {name}
          </h3>

          {from === "preOwned" && (
            <div className="text-xs md:text-sm text-orange-500 pb-1 lg:pb-2 ">
              Starting Price
            </div>
          )}
          <div className="flex items-center justify-between mt-auto border-t border-gray-300 pt-1  ">
            <div className="flex items-baseline gap-1 md:gap-3">
              {from === "preOwned" ? (
                <span className="font-semibold text-sm lg:text-lg xl:text-[26px] whitespace-nowrap">
                  ৳ {priceRange?.min?.toLocaleString()} - ৳{" "}
                  {priceRange?.max?.toLocaleString()}
                </span>
              ) : (
                <span className="font-semibold text-sm lg:text-lg xl:text-[26px] whitespace-nowrap">
                  ৳ {currentPrice?.toLocaleString()}
                </span>
              )}

              {originalPrice && discountPercentage && (
                <span className="text-gray-400 line-through text-[8px] md:text-sm xl:text-base font-normal whitespace-nowrap">
                  ৳ {originalPrice?.toLocaleString()}
                </span>
              )}
            </div>
            {discountPercentage && (
              <span className="bg-secondary text-white px-1 md:px-2 py-0.5 rounded text-[8px]  md:text-xs font-semibold uppercase tracking-wide whitespace-nowrap">
                {discountPercentageCalc}% OFF
              </span>
            )}
          </div>
        </PreFetchLink>

        <div className="h-1.5 lg:h-3 xl:h-4 mt-auto"></div>
        {/* Button + Rating */}
        <div className="flex items-end">
          {from === "preOwned" ? (
            /* Pre-owned: navigate to detail page */
            <PreFetchLink
              href={isStock ? `/used-device/${link}` : "#"}
              disabled={!isStock}
              className={`w-[calc(100%-34px)] lg:w-[calc(100%-52px)] xl:w-[calc(100%-76px)] inline-block rounded-full overflow-hidden p-px xl:p-[1.5px] ${
                isStock
                  ? "gradient cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              <div className="bg-white rounded-full flex items-center justify-center text-xs lg:text-sm xl:text-lg gap-1 lg:gap-2 py-[3px] lg:py-1.5 xl:py-2.5 font-semibold">
                <span
                  className={
                    isStock
                      ? "bg-linear-to-r from-[#18ac8f] to-[#f79904] bg-clip-text text-transparent"
                      : "text-gray-500"
                  }
                >
                  {isStock ? "View all Products" : "Out of Stock"}
                </span>
                {isStock && <MdArrowForwardIos className="text-primary" />}
              </div>
            </PreFetchLink>
          ) : (
            /* Standard product: open cart modal */
            <button
              onClick={() => isStock && setIsModalOpen(true)}
              disabled={!isStock}
              className={`w-[calc(100%-34px)] lg:w-[calc(100%-52px)] xl:w-[calc(100%-76px)] inline-block rounded-full overflow-hidden p-px xl:p-[1.5px] ${
                isStock
                  ? "gradient cursor-pointer"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              <div className="bg-white rounded-full flex items-center justify-center text-xs lg:text-sm xl:text-lg gap-1 lg:gap-2 py-[3px] lg:py-1.5 xl:py-2.5 font-semibold">
                <span
                  className={
                    isStock
                      ? "bg-linear-to-r from-[#18ac8f] to-[#f79904] bg-clip-text text-transparent"
                      : "text-gray-500"
                  }
                >
                  {isStock ? "Add To Bag" : "Out of Stock"}
                </span>
                {isStock && <MdArrowForwardIos className="text-primary" />}
              </div>
            </button>
          )}

          {/* Rating circle */}
          {from === "flashSale" ? (
            <div className="pl-1.5 lg:pl-2.5 xl:pl-3">
              <div className="aspect-square w-8 lg:w-12 xl:w-17  ">
                <div className="gradient p-px xl:p-[1.5px] rounded-full">
                  <div className="w-full h-full aspect-square whitespace-nowrap flex gap-px xl:gap-1 items-center justify-center rounded-full bg-[#F3F2F7] text-[10px] xl:text-sm text-primary">
                    <FaStar />
                    <span>{rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-square w-10 lg:w-15 xl:w-21 absolute -bottom-1 -right-[3px] lg:-bottom-1.5 lg:-right-1.5 z-10 ">
              <div
                className={`w-full h-full aspect-square p-[3px] lg:p-1 xl:p-[6px] rounded-full ${from === "flashSale" ? "bg-transparent" : "bg-white"}`}
                // className={`w-full h-full aspect-square p-[3px] lg:p-1 xl:p-[6px] rounded-full bg-white`}
              >
                <div className="gradient p-px xl:p-[1.5px] rounded-full">
                  <div className="w-full h-full aspect-square whitespace-nowrap flex gap-px xl:gap-1 items-center justify-center rounded-full bg-[#F3F2F7] text-[10px] xl:text-sm text-primary">
                    <FaStar />
                    <span>{rating}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <CartModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        name={name}
        currentPrice={currentPrice}
        image={image}
        slug={link}
      />
    </div>
  );
};

export default CardMain;
