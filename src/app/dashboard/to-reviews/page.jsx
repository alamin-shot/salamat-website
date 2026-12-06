"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Clock } from "lucide-react";
import Link from "next/link";
import clientFetchAPI from "@/utils/clientFetchAPI";

export default function ToReviews() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDeliveredProducts = async () => {
      try {
        const res = await clientFetchAPI("/customer/delivered-products", "GET");
        setOrders(res?.data ?? []);
      } catch (err) {
        setError(err.message || "Failed to load delivered products.");
      } finally {
        setLoading(false);
      }
    };
    fetchDeliveredProducts();
  }, []);

  return (
    <div className="min-h-screen lg:bg-white lg:p-6 rounded-xl dp">
      <title>To Reviews - Tekzo Dashboard</title>
      {/* Page Title */}
      <h1 className="px-4 lg:px-0 text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight capitalize">
        To Reviews
      </h1>

      {/* Main Container */}
      <div className="bg-white lg:shadow-sm rounded-xl lg:border lg:border-gray-100 overflow-hidden">
        {/* Table Header: Visible only on Desktop (lg) */}
        <div className="hidden lg:grid grid-cols-[1fr_200px_180px] px-6 py-4 border-b border-gray-200 bg-gray-50/50">
          <span className="text-xs uppercase tracking-wider text-gray-400 font-bold">
            Product
          </span>
          <span className="text-xs uppercase tracking-wider text-gray-400 font-bold">
            Order Number
          </span>
          <span className="sr-only">Actions</span>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="p-8 text-center text-gray-400">
            Loading delivered products...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-8 text-center text-red-500 bg-red-50 border border-red-100">
            {error}
          </div>
        )}

        {/* List of Orders */}
        {!loading && !error && (
          <div className="divide-y divide-gray-100">
            {orders.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No delivered products to review.
              </div>
            ) : (
              orders.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col lg:grid lg:grid-cols-[1fr_200px_180px] items-start lg:items-center p-4 lg:px-6 lg:py-5 bg-white hover:bg-gray-50 transition-all gap-4 lg:gap-0"
                >
                  {/* 1. Product Info Section */}
                  <div className="flex items-center gap-4 w-full">
                    <div className="relative w-20 h-20 lg:w-16 lg:h-16 rounded-xl overflow-hidden border border-gray-100 bg-white flex-shrink-0 shadow-sm">
                      <Image
                        src={item.image}
                        alt={item.product_name}
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 1024px) 80px, 64px"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-sm lg:text-base font-semibold text-gray-800 leading-tight">
                        {item.product_name}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md border border-gray-200 text-[10px] font-medium text-gray-500 w-fit uppercase tracking-wide bg-gray-50">
                        {Array.isArray(item.attributes) &&
                        item.attributes.length > 0
                          ? item.attributes.map((attr) => attr.name).join(", ")
                          : "-"}
                      </span>
                    </div>
                  </div>

                  {/* 2. Order Number Section */}
                  <div className="flex flex-col lg:block">
                    <span className="text-[10px] uppercase text-gray-400 font-bold lg:hidden mb-1">
                      Order Details
                    </span>
                    <span className="text-sm text-blue-600 font-semibold lg:font-medium bg-blue-50 lg:bg-transparent px-2 py-1 lg:p-0 rounded border border-blue-100 lg:border-none">
                      {item.invoice_number}
                    </span>
                  </div>

                  {/* 3. Action Button Section */}
                  <div className="flex justify-start lg:justify-end w-full lg:w-auto pt-2 lg:pt-0">
                    {item.has_review ? (
                      <span className="w-full lg:w-auto flex items-center justify-center gap-2 bg-green-100 text-green-600 text-xs font-bold px-6 py-3 lg:py-2.5 rounded-lg uppercase tracking-widest whitespace-nowrap border border-green-200">
                        Reviewed
                      </span>
                    ) : (
                      <Link
                        href={`/dashboard/to-reviews/${item?.id}`}
                        className="w-full lg:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-orange-600 active:scale-[0.98] text-white text-xs font-bold px-6 py-3 lg:py-2.5 rounded-lg transition-all uppercase tracking-widest shadow-md shadow-orange-200 lg:shadow-none whitespace-nowrap"
                      >
                        <Clock size={14} strokeWidth={3} />
                        Write a Review
                      </Link>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
