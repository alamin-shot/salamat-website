"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Card from "@/Components/ReuseableComponent/Card";
import Pagination from "@/Components/Shop/Pagination";
import PreOwnedCard from "../ReuseableComponent/PreOwnedCard";
import PreOwnedCard2 from "../ReuseableComponent/PreOwnedCard2";
import CardMain from "../ReuseableComponent/CardMain";
import { MdVerified } from "react-icons/md";

export default function PreownedDeviceClient({
  initialProducts,
  seoData,
  pagination,
  currentPage,
  filterData,
  selectedBrand,
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const products = initialProducts || [];

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold text-gray-900">
          No products available
        </h3>
      </div>
    );
  }

  const handleBrandFilter = (brandSlug) => {
    startTransition(() => {
      if (brandSlug === "all" || brandSlug === selectedBrand) {
        // Clear filter - show all products
        router.push("/used-device");
      } else {
        // Apply filter
        router.push(`/used-device?brand=${brandSlug}`);
      }
    });
  };

  // 1. Calculate the split point (50% of products)
  // 2. Ensure the split point is a multiple of 4 so the grid rows are full
  const halfCount = Math.floor(products.length / 2);
  const splitPoint = Math.max(4, halfCount - (halfCount % 4));

  const firstHalf = products.slice(0, splitPoint);
  const secondHalf = products.slice(splitPoint);

  return (
    <div>
      <Banner
        image={seoData?.banner || "/loginPage/contact-about-bg.webp"}
        title={seoData?.title || "Pre-owned Devices"}
      />
      <Breadcrumbs />

      <div className="flex items-center gap-3 lg:gap-5 mb-4 lg:mb-6 xl:mb-8">
        {/* Logo */}
        <div className="w-17 h-17 lg:w-26 lg:h-26 p-2 shrink-0 rounded-full border-2 lg:border-4 border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
          <Image
            src="/sidebar-icons/used-device.png"
            alt="Product Logo"
            width={60}
            height={60}
            className="object-contain w-full"
          />
        </div>

        <div className="lg:space-y-2">
          <h1 className="text-lg lg:text-xl xl:text-2xl font-semibold text-gray-700 capitalize flex gap-3 items-center">
            Used Device
            <MdVerified className="text-blue-500" />
          </h1>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {filterData.map((brand) => {
              const isActive =
                brand.slug === "all"
                  ? !selectedBrand
                  : selectedBrand === brand.slug;

              return (
                <button
                  key={brand.id}
                  onClick={() => handleBrandFilter(brand.slug)}
                  disabled={isPending}
                  className={`
              group shrink-0 flex items-center justify-center transition-all duration-300 active:scale-95 disabled:opacity-50
              /* Mobile: Small compact chips */
              px-3 py-1.5 min-w-[70px] h-[34px] rounded-lg text-[11px]
              /* Desktop: Larger polished buttons */
              sm:px-6 sm:py-3 sm:min-w-[110px] sm:h-[48px] sm:rounded-xl sm:text-sm
              ${isActive ? "bg-primary " : "bg-[#F1F3F5] hover:bg-[#E8EAEB]"}
            `}
                >
                  {brand.primary_logo ? (
                    <div className="relative w-12 h-4 lg:w-14 lg:h-5">
                      <Image
                        src={brand.primary_logo}
                        alt={brand.name}
                        fill
                        className={`object-contain transition-all duration-300 ${
                          isActive ? "brightness-0 invert" : ""
                        }`}
                        sizes="(max-width: 640px) 48px, 64px"
                        priority={false}
                      />
                    </div>
                  ) : (
                    <span
                      className={`font-bold whitespace-nowrap ${
                        isActive ? "text-white" : "text-[#0F172A]"
                      }`}
                    >
                      {brand.name === "all" ? "All" : brand.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* First Section: Multiple of 4 cards */}
      {firstHalf.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 my-gap ">
          {firstHalf.map((product) => (
            <CardMain
              key={product.id}
              product={product}
              name={product?.product_name}
              category={product?.category?.name}
              categoryLink={product?.category?.slug?.toLowerCase()}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              rating={product?.total_review > 0 ? product?.total_review : ""}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
              from={"preOwned"}
              quantity={product?.total_pre_owned}
              priceRange={product?.price_range}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 mb-8">
          <h3 className="text-lg font-semibold text-gray-900">
            No products found for this brand
          </h3>
        </div>
      )}

      {/* Mid-Page Banner */}
      <div className="my-mt">
        {/* {currentPage === 1 && seoData?.info_banner && (
          <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8 overflow-hidden">
            <Image
              src={seoData?.info_banner}
              alt={seoData?.title || "Promotion"}
              width={4000}
              height={3000}
              className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
              unoptimized
              priority
              // Add sizes to help Next.js serve smaller versions to mobile
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1600px"
            />
          </div>
        )} */}
      </div>

      {/* Second Section: Remaining cards */}
      {secondHalf.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 my-gap mb-8">
          {secondHalf.map((product) => (
            <CardMain
              key={product.id}
              product={product}
              name={product?.product_name}
              category={product?.category?.name}
              categoryLink={product?.category?.slug?.toLowerCase()}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              rating={product?.total_review > 0 ? product?.total_review : ""}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
              from={"preOwned"}
              quantity={product?.total_pre_owned}
              priceRange={product?.price_range}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
    </div>
  );
}
