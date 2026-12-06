"use client";

import { useState, useRef, useEffect, use } from "react";
import Image from "next/image";
import { Star, Camera, ChevronLeft, ChevronRight } from "lucide-react";
import clientFetchAPI from "@/utils/clientFetchAPI";

export default function Page({ params }) {
  const [rating, setRating] = useState(3);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);
  const { id } = use(params);

  useEffect(() => {
    if (!id) {
      setError(
        "Product ID is missing in the route. Please check your URL or navigation.",
      );
      setProduct(null);
      return;
    }
    // Fetch product info for this order_detail_id
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await clientFetchAPI(
          `/customer/delivered-products/${id}`,
          "GET",
        );
        setProduct(res?.data || null);
      } catch (err) {
        setError(err.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setFileName(f.name);
    }
  };

  const handlePost = async () => {
    setError(null);
    setSuccess(false);
    if (!product) {
      setError("Product not loaded");
      return;
    }
    if (!rating || rating < 1 || rating > 5) {
      setError("Rating must be between 1 and 5");
      return;
    }
    setLoading(true);
    try {
      // If file is attached, use fetch with FormData (since clientFetchAPI only supports JSON)
      const formData = new FormData();
      formData.append("order_detail_id", product.id);
      formData.append("rating", rating);
      if (feedback) formData.append("comment", feedback);

      if (file) {
        formData.append("review_image", file);
      }

      const res = await clientFetchAPI(`/customer/reviews`, "POST", formData);
      // if (!res.ok) {
      //     const data = await res.json();
      //     throw new Error(data?.message || "Failed to submit review");
      // }
      setSuccess(true);
      setFeedback("");
      setFile(null);
      setFileName("");
    } catch (err) {
      setError(err.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  const activeRating = hoveredRating || rating;

  return (
    <div className="">
      <h1 className="text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight capitalize">
        Write a Review
      </h1>

      {loading && (
        <div className="p-4 text-center text-gray-400">Loading...</div>
      )}
      {error && (
        <div className="p-4 text-center text-red-500 bg-red-50 border border-red-100 mb-4">
          {error}
        </div>
      )}
      {success && (
        <div className="p-4 text-center text-green-600 bg-green-50 border border-green-100 mb-4">
          Review submitted successfully!
        </div>
      )}

      {product && (
        <div className="bg-gray-100 rounded-2xl p-6 w-full ">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_200px_280px] px-4 pb-3 border-b border-gray-300">
            <span className="text-sm text-gray-400 font-medium">Product</span>
            <span className="text-sm text-gray-400 font-medium">Order#</span>
            <span />
          </div>

          {/* Product Row + Rating */}
          <div className="grid grid-cols-[1fr_200px_280px] items-start px-4 pt-5 pb-6">
            {/* Product Info */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-white flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.product_name}
                  fill
                  className="object-contain p-1"
                  sizes="64px"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-gray-800 leading-snug">
                  {product.product_name}
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full border border-gray-300 text-xs text-gray-500 w-fit bg-white">
                  {Array.isArray(product.attributes) &&
                  product.attributes.length > 0
                    ? product.attributes.map((attr) => attr.name).join(", ")
                    : "-"}
                </span>
              </div>
            </div>

            {/* Order Number */}
            <span className="text-sm text-blue-500 font-medium pt-1">
              {product.invoice_number || product.order_id || product.id}
            </span>

            {/* Star Rating + Score Card */}
            <div className="flex flex-col items-center gap-3">
              {/* Stars */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={22}
                      className={
                        star <= activeRating
                          ? "fill-orange-500 text-orange-500"
                          : "fill-gray-300 text-gray-300"
                      }
                    />
                  </button>
                ))}
              </div>

              {/* Score Card with Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setRating((r) => Math.max(1, r - 1))}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="bg-white rounded-2xl px-6 py-3 text-center shadow-sm min-w-[100px]">
                  <p className="text-3xl font-bold text-orange-500 leading-none">
                    {rating}.0
                  </p>
                  <p className="text-xs text-gray-400 mt-1">out of 5</p>
                </div>

                <button
                  onClick={() => setRating((r) => Math.min(5, r + 1))}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Form */}
          <div className="grid grid-cols-2 gap-8 px-4 mt-2">
            {/* Attach File */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-0.5">
                Attach File
              </p>
              <p className="text-xs text-gray-400 mb-3">Optional</p>

              <div className="flex items-center gap-2">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white h-10">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 h-full text-sm font-semibold text-gray-700 bg-white border-r border-gray-300 hover:bg-gray-50 transition-colors whitespace-nowrap"
                  >
                    Choose File
                  </button>
                  <span className="px-3 text-xs text-gray-400 truncate max-w-[140px]">
                    {fileName || "No file chosen"}
                  </span>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors"
                >
                  <Camera size={16} className="text-gray-500" />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Maximum file size should be 5 MB
              </p>
            </div>

            {/* Feedback */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-0.5">
                Write your feedback
              </p>
              <p className="text-xs text-gray-400 mb-3">Optional</p>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full h-28 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-orange-300 transition"
                placeholder="Share your experience..."
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 px-4 mt-6">
            <button
              onClick={() => window.history.back()}
              className="px-10 py-3 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-500 text-sm font-bold uppercase tracking-widest transition-colors"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={handlePost}
              className="px-10 py-3 rounded-full bg-primary hover:bg-orange-600 text-white text-sm font-bold uppercase tracking-widest transition-colors"
              disabled={loading}
            >
              {loading ? "Posting..." : "Post"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
