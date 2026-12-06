"use client";

import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={
            star <= rating
              ? "fill-orange-500 text-orange-500"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
}

function ScoreCard({ rating }) {
  return (
    <div className="bg-white rounded-2xl px-4 py-3 text-center w-full max-w-[110px] shadow-sm border border-gray-100">
      <p className="text-[28px] font-bold text-orange-500 leading-none">
        {rating}.0
      </p>
      <div className="mt-2 bg-gray-400 rounded-full py-0.5 px-2">
        <p className="text-[10px] text-white font-medium uppercase tracking-wider">
          out of 5
        </p>
      </div>
    </div>
  );
}

function ReviewRow({ review, isLast }) {
  return (
    <div
      className={`flex flex-col lg:flex-row items-stretch ${!isLast ? "border-b border-gray-300" : ""}`}
    >
      {/* 1. Main Content Section */}
      <div className="flex-1 py-6 lg:pr-8 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-[64px] h-[64px] rounded-xl overflow-hidden border border-gray-200 bg-white flex-shrink-0 shadow-sm">
            <Image
              src={review.product.image}
              alt={review.product.name}
              fill
              className="object-contain p-1"
              sizes="64px"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-bold text-gray-800 leading-tight">
              {review.product.name}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-gray-200 text-[10px] text-gray-500 font-medium bg-white w-fit">
              {review.product.attribute || "-"}
            </span>
          </div>
        </div>

        <StarRating rating={review.rating} />

        <div className="space-y-2">
          <p className="text-[12px] font-bold text-gray-500 uppercase tracking-tight">
            My feedback
          </p>
          <div className="bg-white/60 rounded-xl p-4 border border-white shadow-sm">
            <p className="text-[13px] text-gray-600 leading-relaxed italic">
              "{review.comment || "No feedback provided."}"
            </p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-px h-px lg:h-auto bg-gray-300" />

      <div className="flex divide-x divide-gray-300 lg:divide-x-0">
        <div className="flex-1 lg:w-[200px] py-6 px-5 lg:px-8 flex flex-col gap-3">
          <p className="text-[12px] font-bold text-gray-500 uppercase tracking-tight">
            My Rating
          </p>
          <ScoreCard rating={review.rating} />
        </div>

        <div className="flex-1 lg:w-[200px] py-6 px-5 lg:px-8 flex flex-col gap-3">
          <p className="text-[12px] font-bold text-gray-500 uppercase tracking-tight">
            Attached File
          </p>
          {review.review_image ? (
            <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow-md group cursor-pointer">
              {/*<Image src={review.review_image} alt="Attached file" fill className="object-cover group-hover:scale-110 transition-transform" sizes="64px" />*/}
            </div>
          ) : (
            <div className="w-16 h-16 rounded-xl border border-dashed border-gray-400 flex flex-col items-center justify-center bg-gray-50/50">
              <ImageIcon size={18} className="text-gray-300" />
              <span className="text-[9px] text-gray-400 mt-1">None</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Skeleton
function SkeletonRow({ isLast }) {
  return (
    <div
      className={`flex flex-col lg:flex-row items-stretch ${!isLast ? "border-b border-gray-300" : ""}`}
    >
      <div className="flex-1 py-6 lg:pr-8 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-gray-200 animate-pulse flex-shrink-0" />
          <div className="flex flex-col gap-2">
            <div className="h-4 w-36 bg-gray-200 rounded animate-pulse" />
            <div className="h-3 w-16 bg-gray-200 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-4 h-4 rounded bg-gray-200 animate-pulse"
            />
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          <div className="h-16 w-full bg-gray-200 rounded-xl animate-pulse" />
        </div>
      </div>

      <div className="w-full lg:w-px h-px lg:h-auto bg-gray-300" />

      <div className="flex divide-x divide-gray-300 lg:divide-x-0">
        <div className="flex-1 lg:w-[200px] py-6 px-5 lg:px-8 flex flex-col gap-3">
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          <div className="h-20 w-24 bg-gray-200 rounded-2xl animate-pulse" />
        </div>
        <div className="flex-1 lg:w-[200px] py-6 px-5 lg:px-8 flex flex-col gap-3">
          <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />
          <div className="w-16 h-16 rounded-xl bg-gray-200 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function MyReviewHistory() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await clientFetchAPI(
          `/customer/reviews?page=${currentPage}`,
          "GET",
        );
        setReviews(res?.data?.data ?? []);
        setTotalPages(res?.data?.last_page ?? 1);
      } catch (err) {
        setError(err.message || "Failed to load reviews.");
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [currentPage]);

  return (
    <div className="lg:px-6 lg:py-6 lg:bg-white min-h-screen lg:rounded-xl dp">
      <title>Review History - Tekzo Dashboard</title>
      <h1 className="text-[24px] font-black text-gray-800 mb-6 px-4 lg:px-0">
        My Review History
      </h1>

      <div className="bg-[#f5f5f5] rounded-3xl overflow-hidden border border-gray-200 lg:mx-0">
        {/* Header */}
        <div className="px-6 pt-6 pb-2 border-b border-gray-200">
          <p className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mb-1">
            Activity Log
          </p>
          <p className="text-[14px] text-gray-600">
            Reviewing{" "}
            <span className="font-bold text-gray-800">Purchased Items</span>
          </p>
        </div>

        {/* List */}
        <div className="px-6 pb-6">
          {loading &&
            [1, 2].map((i) => <SkeletonRow key={i} isLast={i === 2} />)}

          {error && (
            <div className="py-10 text-center text-red-500 bg-red-50 rounded-xl my-4 border border-red-100">
              {error}
            </div>
          )}

          {!loading && !error && reviews.length === 0 && (
            <div className="py-10 text-center text-gray-400">
              No reviews yet.
            </div>
          )}

          {!loading &&
            !error &&
            reviews.map((review, index) => (
              <ReviewRow
                key={review.id}
                review={review}
                isLast={index === reviews.length - 1}
              />
            ))}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center lg:justify-end items-center gap-3 mt-8">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-500 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-20 transition-all shadow-sm"
          >
            <ChevronLeft size={20} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-bold transition-all shadow-sm ${
                page === currentPage
                  ? "bg-primary text-white scale-110 shadow-orange-200"
                  : "bg-white text-gray-400 border border-gray-100 hover:border-orange-200"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2.5 rounded-full bg-white border border-gray-200 text-gray-500 hover:bg-orange-50 hover:text-orange-600 disabled:opacity-20 transition-all shadow-sm"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
