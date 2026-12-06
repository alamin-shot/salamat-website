"use client";

import { useState } from "react";
import ProductSidebar from "@/Components/PreownedDevice/ProductSidebar";
import DeviceCard from "@/Components/PreownedDevice/DeviceCard";
import {
  DesktopFilterBar,
  MobileFilterSidebar,
} from "@/Components/PreownedDevice/FilterSidebar";
import { useEnsureScrolling } from "@/hooks/useBodyScrollLock";
import Banner from "../ReuseableComponent/Banner";
import Breadcrumbs from "../ReuseableComponent/Breadcrumbs";

const IconFilter = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <path d="M1 3h13M3.5 7.5h8M6 12h3" />
  </svg>
);

export default function PreOwnedDeviceClient({
  listings,
  conditions,
  storages,
  brand,
}) {
  useEnsureScrolling();

  const [filters, setFilters] = useState({ condition: "", storage: "" });
  const [activeFilterCount, setActiveFilterCount] = useState(0);
  const [storageSearchTerm, setStorageSearchTerm] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    setActiveFilterCount(
      Object.values(newFilters).filter((v) => v !== "").length,
    );
  };

  const handleResetFilters = () => {
    setFilters({ condition: "", storage: "" });
    setActiveFilterCount(0);
    setStorageSearchTerm("");
  };

  const getFilteredListings = () => {
    let filtered = listings;

    if (filters.condition) {
      const conditionId = parseInt(filters.condition);
      filtered = filtered.filter((listing) => {
        if (listing.condition_id === conditionId) return true;
        const conditionAttr = listing?.attributes?.find(
          (a) => a.name === "Condition",
        );
        if (conditionAttr) {
          const selectedCondition = conditions.find(
            (c) => c.id === conditionId,
          );
          return conditionAttr.value.includes(selectedCondition?.name);
        }
        return false;
      });
    }

    if (filters.storage) {
      const storageId = parseInt(filters.storage);
      filtered = filtered.filter((listing) => {
        if (listing.storage_id === storageId) return true;
        const storageAttr = listing?.attributes?.find(
          (a) => a.name === "Storage",
        );
        if (storageAttr) {
          const selectedStorage = storages.find((s) => s.id === storageId);
          return storageAttr.value === selectedStorage?.name;
        }
        return false;
      });
    }

    return filtered;
  };

  const displayListings = getFilteredListings();

  return (
    <>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div className="min-h-screen overflow-y-auto">
        <Banner
          image={brand?.shop_banner || "/all-product-banner.webp"}
          title={"careers"}
        />
        <Breadcrumbs></Breadcrumbs>
        <div className="flex flex-col lg:flex-row ">
          <ProductSidebar products={listings} />

          <main className="flex-1 min-w-0 lg:bg-gray-50/50">
            <div className="lg:p-7">
              <div className="flex items-end justify-between mb-5 gap-3 flex-wrap">
                <div>
                  <h2 className="text-xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                    Available Units
                  </h2>
                  <p className="text-[13px] text-gray-400 mt-0.5">
                    {listings.length} listings
                  </p>
                </div>

                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium transition-colors hover:bg-[#e55e18]"
                >
                  <IconFilter />
                  Filters
                </button>
              </div>

              <div className="hidden lg:block">
                <DesktopFilterBar
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  activeFilterCount={activeFilterCount}
                  onResetFilters={handleResetFilters}
                  conditions={conditions}
                  storages={storages}
                  storageSearchTerm={storageSearchTerm}
                  onStorageSearchChange={setStorageSearchTerm}
                />
              </div>

              {displayListings.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-3xl mb-4">
                    📦
                  </div>
                  <p className="text-base font-semibold text-gray-700 mb-1">
                    No units available
                  </p>
                  <p className="text-sm text-gray-400">
                    Check back later for new listings
                  </p>
                </div>
              ) : (
                <div
                  className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-3 md:gap-4"
                  style={{ animation: "fadeUp 0.25s ease" }}
                >
                  {displayListings.map((listing) => (
                    <DeviceCard key={listing.id} listing={listing} />
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>

      <MobileFilterSidebar
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        filters={filters}
        onFilterChange={handleFilterChange}
        activeFilterCount={activeFilterCount}
        onResetFilters={handleResetFilters}
        conditions={conditions}
        storages={storages}
        storageSearchTerm={storageSearchTerm}
        onStorageSearchChange={setStorageSearchTerm}
      />
    </>
  );
}
