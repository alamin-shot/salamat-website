"use client";

import Image from "next/image";
import { useState } from "react";
import DeviceSidebar from "./DeviceSidebar";
import Link from "next/link";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";

const QUALITY_STYLE = {
  Excellent: "bg-emerald-50 text-emerald-700 border-emerald-100",
  Good: "bg-blue-50 text-blue-600 border-blue-100",
  Fair: "bg-orange-50 text-orange-600 border-orange-100",
  Low: "bg-red-50 text-red-500 border-red-100",
};

export default function DeviceCard({ listing }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Extract quality level from condition (e.g., "Excellent - Pre-Owned" -> "Excellent")
  const getQualityLevel = () => {
    const conditionAttr = listing?.attributes.find(
      (a) => a.name === "Condition",
    );
    if (!conditionAttr) return null;
    const quality = conditionAttr.value.split(" - ")[0]; // Extract "Excellent" from "Excellent - Pre-Owned"
    return quality;
  };

  const qualityLevel = getQualityLevel();

  return (
    <>
      <div
        // onClick={handleCardClick}
        className="group flex flex-col overflow-hidden mb-0.5 rounded-2xl border border-gray-100 shadow bg-white transition-all duration-300 hover:border-primary/40 hover:shadow-[0_12px_32px_rgba(254,118,45,0.12)]"
      >
        {/* stock:{listing?.is_stock ? "available" : "stock out"} */}
        {/* Image Section */}
        <PreFetchLink
          href={`/used-device/product/${listing?.slug}?preOwnedId=${listing?.id}`}
          className="relative aspect-square shrink-0 overflow-hidden"
        >
          <Image
            src={listing?.product_image || "/placeholder.jpg"}
            alt={listing?.product_name || "Product image"}
            fill
            className="object-cover group-hover:scale-105 duration-300"
          />
        </PreFetchLink>
        {/* Body Section */}
        <div className="p-1.5 md:p-4 flex flex-col flex-1">
          {/* Specs Row */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-col">
              {listing?.attributes.find((a) => a.name === "Storage") && (
                <div className="flex flex-col">
                  <span className="text-[9px] text-gray-400 uppercase font-bold tracking-tight">
                    Storage
                  </span>

                  <span className="text-xs font-bold text-secondary">
                    {listing.attributes.find((a) => a.name === "Storage").value}
                  </span>
                </div>
              )}
            </div>
            {listing?.battery_health && (
              <div className="flex flex-col items-end">
                <span className="text-[9px] text-gray-400 uppercase font-bold tracking-tight whitespace-nowrap">
                  Battery Health
                </span>
                <span
                  // className={`text-[11px] lg:text-[13px] font-bold`}
                  className={`text-[11px] lg:text-[13px] font-bold ${listing?.battery_health >= 85 ? "text-secondary" : "text-amber-600"}`}
                >
                  {listing?.battery_health}%
                </span>
              </div>
            )}
          </div>

          {/* Info Row */}
          <div className="flex flex-col gap-2 py-3 border-t border-gray-100">
            {/* Quality Badge */}
            {qualityLevel && (
              <div className="flex items-center justify-between lg:justify-start gap-2">
                <span className="text-[10px] lg:text-[11px] text-gray-400 font-medium">
                  Condition:
                </span>
                <span
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${QUALITY_STYLE[qualityLevel]}`}
                >
                  {qualityLevel}
                </span>
              </div>
            )}
            {listing?.attributes
              .filter((a) => a.name != "Storage" && a.name != "Condition")
              .map((a, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between lg:justify-start gap-2"
                >
                  <span className="text-[10px] lg:text-[11px] text-gray-400 font-medium">
                    {a?.name}:
                  </span>
                  <span className="text-[11px] font-semibold text-gray-700 capitalize text-right lg:text-left">
                    {a?.value}
                  </span>
                </div>
              ))}
          </div>

          {/* Price & Stock */}
          <div className="mt-auto pt-3 border-t border-gray-100">
            <div className="flex flex-col mb-3">
              <span className="text-[9px] text-gray-400 uppercase font-bold tracking-tight">
                Price
              </span>
              <p className="text-base lg:text-xl font-black text-primary leading-none">
                ৳{listing?.regular_price}
              </p>
            </div>
          </div>
          {listing?.is_stock ? (
            <Link
              href={`/used-device/product/${listing?.slug}?preOwnedId=${listing?.id}`}
              className="gradient text-white rounded-lg py-1.5 text-xs lg:text-sm cursor-pointer inline-block text-center"
            >
              View Details
            </Link>
          ) : (
            <button className="bg-gray-400 text-white rounded-lg py-1.5 text-xs lg:text-sm cursor-pointer">
              Sold
            </button>
          )}
        </div>
      </div>

      {/* Device Sidebar — only mount when open to avoid stacking fixed layers per card */}
      {isSidebarOpen && (
        <DeviceSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          listing={listing}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      )}
    </>
  );
}
