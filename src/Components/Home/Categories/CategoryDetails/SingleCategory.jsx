"use client";
import React from "react";
import Image from "next/image";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import CategoryProducts from "./CategoryProducts";
import { useRouter } from "next/navigation";
import { MdVerified } from "react-icons/md";
import Filter from "./Filter";

const SingleCategory = ({
  product,
  activeCategory,
  activeBrand,
  fromCategory,
}) => {
  const router = useRouter();
  const tabBase =
    "px-5 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer";
  const tabActive = "bg-primary text-white shadow-md";
  const tabInactive = "bg-[#F3F4F6] text-gray-600 hover:bg-gray-200";

  // Pass currentFilters from URL to Filter component
  const handleFilterChange = (filters) => {
    // Filters are already handled by Filter component's router.push
    // This is just to maintain component hierarchy
  };

  const handleFilter = (slug, type) => {
    const params = new URLSearchParams(window.location.search);

    if (type === "category") {
      if (slug === "all") {
        params.delete("category");
      } else {
        params.set("category", slug);
      }
      params.delete("brand"); // mutual exclusion
    } else if (type === "brand") {
      if (slug === "all") {
        params.delete("brand");
      } else {
        params.set("brand", slug);
      }
      params.delete("category"); // mutual exclusion
    }

    const query = params.toString();
    router.push(query ? `?${query}` : "?", { scroll: false });
  };

  // Extracted to avoid duplicating JSX for desktop/mobile
  const categoryTabs = product?.categories?.map((item) => (
    <button
      key={item.id}
      onClick={() => handleFilter(item.slug, "category")}
      className={`${tabBase} ${activeCategory === item.slug ? tabActive : tabInactive}`}
    >
      {item.name}
    </button>
  ));

  const brandTabs = product?.brands?.map((item) => (
    <button
      key={item.id}
      title={item?.name}
      onClick={() => handleFilter(item.slug, "brand")}
      className={`px-5 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${activeBrand === item.slug ? "bg-primary text-white shadow-md" : "bg-gray-100"}`}
    >
      {item.name === "All Products" ? (
        <span>All Products</span>
      ) : (
        <Image
          src={item?.primary_logo}
          alt={item?.name}
          title={item?.name}
          width={400}
          height={300}
          className="w-12 h-auto"
        />
      )}
    </button>
  ));

  return (
    <div>
      <Breadcrumbs />
      <header className="w-full">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="flex items-center gap-3 lg:gap-5">
            {/* Logo */}
            <div className="w-17 h-17 lg:w-26 lg:h-26 p-2 shrink-0 rounded-full border-2 lg:border-4 border-gray-200 flex items-center justify-center overflow-hidden bg-gray-50">
              {product?.logo && (
                <Image
                  src={product.logo}
                  alt={product.name || "Product Logo"}
                  width={60}
                  height={60}
                  className="object-contain w-12 h-12 lg:w-17 lg:h-17"
                />
              )}
            </div>

            <div className="lg:space-y-2.5">
              <div>
                <h1 className="text-lg lg:text-xl xl:text-2xl font-semibold text-gray-700 capitalize flex gap-3 items-center">
                  {product?.name}
                  <MdVerified className="text-blue-500" />
                </h1>
                <p className="mt-px italic text-xs font-medium uppercase tracking-widest text-slate-500">
                  {product?.tagline}
                </p>
              </div>
              {/* Desktop tabs */}
              <div className="hidden lg:flex flex-wrap gap-2 overflow-x-auto no-scrollbar">
                {categoryTabs}
                {brandTabs}
              </div>
            </div>
          </div>

          {/* Mobile tabs */}
          <div className="flex lg:hidden flex-wrap gap-2 overflow-x-auto no-scrollbar">
            {categoryTabs}
            {brandTabs}
          </div>
        </div>
      </header>
      <div className="h-6 2xl:h-8"></div>
      <Filter></Filter>
      <CategoryProducts
        fromCategory={fromCategory}
        product={product}
        onFiltersChange={handleFilterChange}
      />
    </div>
  );
};

export default SingleCategory;
