"use client";

import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import SwiperSliderAll from "@/Components/ReuseableComponent/Swiper/SwiperSliderAll";
import Image from "next/image";
import { SwiperSlide } from "swiper/react";

const FeatureProductsCategory2 = ({ brands }) => {
  return (
    <div className="">
      <SwiperSliderAll>
        {brands.map((brand) => (
          <SwiperSlide key={brand.id}>
            <div>
              <div className="relative group">
                <PreFetchLink
                  href={`/brands/${brand?.slug?.toLowerCase()}`}
                  className="relative h-[100px] lg:h-[200px] block w-full rounded-2xl lg:rounded-3xl overflow-hidden"
                >
                  {/* Shop Banner */}
                  <Image
                    src={brand.shop_banner || "/all-product-banner.webp"}
                    alt={brand.name}
                    height={3000}
                    width={4000}
                    className="w-full h-full object-cover brightness-50 duration-400"
                  />

                  {/* Secondary Logo on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="relative w-24 h-12 lg:w-36 lg:h-16">
                      <Image
                        src={brand.secondary_logo || "/all-product-banner.webp"}
                        alt={brand.name}
                        width={8000}
                        height={4000}
                        className="w-full h-full object-contain brightness-0 invert"
                      />
                    </div>
                  </div>
                </PreFetchLink>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </SwiperSliderAll>
    </div>
  );
};

export default FeatureProductsCategory2;
