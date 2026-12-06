"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useEffect, useState } from "react";
import Image from "next/image";
import fetchAPI from "@/utils/fetchAPI";
import "swiper/css";

export default function FeaturedBrandsSection() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const result = await fetchAPI("/all-brands");
        if (result?.data?.brands) {
          setBrands(result.data.brands);
        }
      } catch (error) {
        console.error("Error fetching brands:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  const customEase = [0.16, 1, 0.3, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: customEase },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-gray-50/50 via-white to-white py-10 lg:py-15">
      {/* Main Container */}
      <div className="w-full relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-start mb-8 lg:mb-12"
        >
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#18ac8f]/10 to-[#fe762d]/10 rounded-full border border-[#18ac8f]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#18ac8f]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#18ac8f] uppercase">
              Global Partnerships
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8"
          >
            Trusted by{" "}
            <span className="block mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18AC8F] via-[#6baa0b] to-[#fe762d] pb-2">
              {brands.length}+ Global Brands
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            Salamat Innovation partners with world-leading technology brands,
            delivering authenticated distribution across multiple channels and
            markets.
          </motion.p>
        </motion.div>

        {/* Premium Swiper Slider - Auto Play with Brands */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: customEase }}
          className="relative"
        >
          {loading ? (
            <div className="flex items-center justify-center h-32 text-gray-500">
              Loading brands...
            </div>
          ) : brands.length > 0 ? (
            <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              loop={true}
              speed={2000}
              breakpoints={{
                320: { slidesPerView: 2, spaceBetween: 12 },
                640: { slidesPerView: 3, spaceBetween: 16 },
                1024: { slidesPerView: 5, spaceBetween: 20 },
                1280: { slidesPerView: 6, spaceBetween: 24 },
              }}
              className="w-full py-4"
            >
              {brands.map((brand) => (
                <SwiperSlide key={`${brand.slug}-${brand.id}`}>
                  <motion.a
                    href={`https://www.tekzo.com.bd/brands/${brand.slug?.toLowerCase()}`}
                    target="blank"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    prefetch={false}
                    className="group relative flex flex-col items-center justify-center bg-gradient-to-br from-white to-gray-50 border border-gray-200 p-6 rounded-xl transition-all duration-300 cursor-pointer h-32 sm:h-36"
                  >
                    {/* Premium Border Highlight */}
                    <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-[#18ac8f]/40 transition-colors duration-300 pointer-events-none" />

                    {/* Brand Logo */}
                    <div className="w-16 h-16 flex items-center justify-center overflow-hidden mb-2 transition-transform duration-300">
                      <Image
                        src={
                          brand.secondary_logo ||
                          brand.primary_logo ||
                          "/placeholder-logo.png"
                        }
                        alt={`${brand.name} Logo`}
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {/* Brand Name */}
                    <span className="text-xs sm:text-sm font-bold text-gray-700 group-hover:text-gray-900 transition-colors duration-300 text-center line-clamp-2 px-1">
                      {brand.name}
                    </span>
                  </motion.a>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex items-center justify-center h-32 text-gray-500">
              No brands found.
            </div>
          )}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 lg:mt-16 pt-8 lg:pt-12 border-t border-gray-200"
        >
          {[
            { label: "Active Brands", value: `${brands.length}+` },
            { label: "Global Coverage", value: "50+ Countries" },
            { label: "Product Categories", value: "25+" },
            { label: "Distribution Centers", value: "10+" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-lg sm:text-2xl md:text-3xl lg:text-3xl font-black bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] to-[#fe762d]">
                {stat.value}
              </p>
              <p className="text-[10px] md:text-xs lg:text-sm font-semibold text-gray-600 mt-1.5 lg:mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
