"use client";

import Image from "next/image";
import Link from "next/link";
import {
  IoFlameOutline,
  IoHeartOutline,
  IoCartOutline,
  IoFlash,
} from "react-icons/io5";
import SearchModalSkeleton from "@/Components/LegacyHome/Components/SearchModal/SearchModalSkeleton";
import { FaArrowRight } from "react-icons/fa";
import getFeature from "@/Components/LegacyHome/library/getFeatureProduct";
import { useEffect, useState } from "react";
import getHomeCategories from "@/Components/LegacyHome/library/getHomeCategories";
import { p } from "framer-motion/client";

export default function PremiumModalContent({
  searchQuery,
  searchResults,
  isLoading,
  setIsModalOpen,
}) {
  const [products, setProducts] = useState(null);
  const [homeCat, setHomeCat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getFeature();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // get home cat
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getHomeCategories();
        setHomeCat(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 gap-4 lg:gap-0 ">
      {/* SIDEBAR */}
      <aside
        className={`${searchQuery ? "hidden lg:flex" : "flex"} flex w-full lg:w-65 xl:w-72 lg:border-r border-gray-100 flex-col bg-[#F9FAFB] rounded-2xl lg:rounded-3xl h-auto lg:h-full overflow-y-auto`}
      >
        <div className="p-4 md:p-8 ">
          <div className="flex items-center gap-2 text-orange-500 mb-4 lg:mb-8">
            <IoFlameOutline className="text-xl" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-900">
              Trending Now
            </span>
          </div>

          <nav className="space-y-6">
            <div>
              {loading ? (
                <p className="text-sm text-gray-600">Loading...</p>
              ) : (
                <ul className="space-y-3">
                  {homeCat?.map((item) => (
                    <li key={item.id} className="">
                      <Link
                        href={`/categories/${item?.slug}`}
                        className="group flex items-center justify-between cursor-pointer"
                        onClick={() => setIsModalOpen(false)}
                      >
                        <span className="text-xs text-gray-500 group-hover:text-black transition-colors">
                          {item.name}
                        </span>
                        <span className="text-[9px] bg-gray-200 text-gray-400 px-1.5 py-0.5 rounded group-hover:bg-orange-100 group-hover:text-orange-600 transition-all font-bold">
                          HOT
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 min-h-0 bg-transparent overflow-hidden">
        {searchQuery ? (
          // Search Results Section
          <div className="flex-1 overflow-y-auto lg:px-6 custom-scrollbar ">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Search Results
                <span className="ml-2 text-xs font-normal text-gray-400 font-mono">
                  ({searchResults?.length})
                </span>
              </h2>
              <Link
                href={`/search?query=${encodeURIComponent(searchQuery)}`}
                className="flex gap-2 text-primary items-center text-sm"
                onClick={() => setIsModalOpen(false)}
              >
                View All <FaArrowRight size={12} />
              </Link>
            </div>

            {isLoading ? (
              <SearchModalSkeleton></SearchModalSkeleton>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4 py-4">
                {searchResults.slice(0, 20).map((product, index) => (
                  <Link
                    href={`/product/${product?.slug}`}
                    key={index}
                    onClick={() => setIsModalOpen(false)}
                    className=" bg-white border border-gray-100 rounded-2xl lg:rounded-3xl overflow-hidden  transition-colors cursor-pointer "
                  >
                    <div
                      key={product.id}
                      className="group flex flex-col bg-white border border-gray-100  p-4 hover:border-gray-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300"
                    >
                      {/* Image Section */}
                      <div className="aspect-square relative mb-4 flex items-center justify-center">
                        <div className="relative w-full h-full p-2">
                          <Image
                            src={
                              product?.product_image?.includes(
                                "https://d2c2zgda4zwbg9.cloudfront.net/",
                              )
                                ? product.product_image
                                : "/placeholder.jpg"
                            }
                            alt={
                              product?.product_name || "search product image"
                            }
                            fill
                            className="object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                          />
                        </div>
                      </div>

                      {/* Content Section: Lite Black Style */}
                      <div className="flex flex-col gap-1">
                        <h3 className="text-xs md:text-sm font-semibold text-gray-700 leading-tight group-hover:text-black transition-colors line-clamp-1">
                          {product?.product_name}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <p className="text-gray-500">
                    No products found for &ldquo;{searchQuery}&rdquo;
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Original Featured Products Section
          <>
            {/* 4-Grid Layout for XL */}
            <div className="flex-1 overflow-y-auto lg:px-6 custom-scrollbar">
              <div className="pb-6">
                <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                  Featured Products
                </h2>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-4">
                {products?.map((product) => (
                  <Link
                    href={`/product/${product?.slug}`}
                    key={product.id}
                    onClick={() => setIsModalOpen(false)}
                    className="group flex flex-col bg-white border border-gray-100 rounded-2xl lg:rounded-3xl p-4 hover:border-gray-200 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300"
                  >
                    {/* Image Section */}
                    <div className="aspect-square relative mb-4 flex items-center justify-center">
                      <div className="relative w-full h-full p-2">
                        <Image
                          src={product?.product_image}
                          alt={product?.product_name}
                          fill
                          className="object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        />
                      </div>
                    </div>

                    {/* Content Section: Lite Black Style */}
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[13px] font-semibold text-gray-700 leading-tight group-hover:text-black transition-colors line-clamp-1">
                        {product?.product_name}
                      </h3>

                      <div className="flex flex-col gap-1 mt-1">
                        <p className="text-[17px] font-bold text-gray-900 tracking-tight">
                          ৳ {product?.final_price.toLocaleString()}
                        </p>

                        <div className="flex items-center gap-3">
                          <span className="text-[12px] text-gray-400 line-through">
                            ৳ {product?.regular_price.toLocaleString()}
                          </span>
                          <div className="bg-[#E7FAED] px-2 py-1 rounded-full flex items-center">
                            <span className="text-[10px] font-bold text-[#14C94F] whitespace-nowrap">
                              ৳ {product?.discount_amount.toLocaleString()} OFF
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
