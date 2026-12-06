"use client";

import React, { useRef, useState } from "react";
import { Swiper } from "swiper/react";


import { Autoplay, Pagination, Navigation } from "swiper/modules";
import SkeletonFlashSell from "@/Components/Home/FlashSale/SkeletonFlashSell";

export default function SwiperSlider22({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const progressCircle = useRef(null);
  const progressContent = useRef(null);

  const onAutoplayTimeLeft = (s, time, progress) => {
    if (!progressCircle.current) return;
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

  return (
    <div className="relative w-full">
      {/* 1. Skeleton Loader: active until Swiper has fully initiated */}
      {!isLoaded && <SkeletonFlashSell></SkeletonFlashSell>}

      {/* 2. Swiper Container: hidden without collapsing layout, fades in smoothly */}
      <div
        className={`w-full transition-opacity duration-300 ${
          isLoaded
            ? "opacity-100 h-auto visible"
            : "opacity-0 h-0 overflow-hidden invisible"
        }`}
      >
        <Swiper
          spaceBetween={15}
          speed={1200}
          centeredSlides={false}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={false}
          modules={[Autoplay, Pagination, Navigation]}
          onAutoplayTimeLeft={onAutoplayTimeLeft}
          onInit={() => setIsLoaded(true)}
          className="mySwiper22 relative"
          slidesPerView={2}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
        >
          {children}
        </Swiper>
      </div>

    </div>
  );
}
