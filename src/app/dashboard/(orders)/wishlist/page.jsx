"use client";

import { useState, useEffect } from "react";
import clientFetchAPI from "@/utils/clientFetchAPI";
import {
  fireCartAdded,
  fireWishlistAdded,
  fireWishlistRemoved,
} from "@/context/CounterContext";

// --- Helpers ---
function formatBDT(amount) {
  return `৳ ${Number(amount).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
  })}`;
}

function mapWishlistItem(item) {
  const mrp = item.maxRetailPrice ?? 0;
  const discountType = item.discountType ?? "none";
  const discountAmount = item.discountAmount ?? 0;

  let discountedPrice = mrp;
  if (discountType === "percent" && discountAmount > 0) {
    discountedPrice = mrp - (mrp * discountAmount) / 100;
  } else if (discountType === "fixedgit" && discountAmount > 0) {
    discountedPrice = mrp - discountAmount;
  }

  const flatDiscount = mrp - discountedPrice;

  // Resolve variantId from multiple possible shapes:
  // - wishlist API may return item.variant_id directly
  // - or nested item.variant[0].variant_id (cart-style)
  // - or nested item.variant[0].id
  const variantId =
    item.variant_id ??
    item.variant?.[0]?.variant_id ??
    item.variant?.[0]?.id ??
    null;

  return {
    id: item.id,
    name: item.product?.name || "Unknown Product",
    category: item.category?.name || "",
    brand: item.brand?.name || "",
    image: item.product?.image || "",
    price: mrp,
    discountedPrice,
    flatDiscount,
    quantity: item.quantity ?? 1,
    discountType,
    discountAmount,
    variants: item.variant || [],
    variantId,
  };
}

// --- Sub-components ---
function VariantBadges({ variants }) {
  if (!variants || variants.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {variants.map((v) => (
        <span
          key={v.id}
          className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md"
        >
          {v.name}: <span className="font-medium text-gray-700">{v.value}</span>
        </span>
      ))}
    </div>
  );
}

function WishlistCard({ product, onRemove, onAddToCart }) {
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartAdded, setCartAdded] = useState(false);
  const [cartError, setCartError] = useState(null);

  const handleAddToCart = async () => {
    if (addingToCart || cartAdded) return;
    setCartError(null);
    setAddingToCart(true);
    try {
      await onAddToCart(product);
      setCartAdded(true);
      setTimeout(() => setCartAdded(false), 2000);
    } catch (err) {
      setCartError(err.message || "Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 h-fit flex flex-col">
      {/* Card Header */}
      <div className="flex items-center justify-end px-4 py-3 border-b border-gray-100">
        <button
          onClick={() => onRemove(product.id)}
          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
          title="Remove from wishlist"
        >
          ✕
        </button>
      </div>

      {/* Product Image */}
      <div className="bg-gray-50 flex items-center justify-center h-52">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 object-contain drop-shadow-md"
        />
      </div>

      {/* Product Info */}
      <div className="px-4 py-4 bg-white flex-1">
        <h3 className="font-bold text-gray-900 text-base line-clamp-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-400 mt-0.5">
          {product.category}
          {product.brand ? ` · ${product.brand}` : ""}
        </p>
        <VariantBadges variants={product.variants} />
      </div>

      {/* Price */}
      <div className="px-4 pb-4 bg-gray-50 pt-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-lg">
            {formatBDT(product.discountedPrice)}
          </span>
          {product.flatDiscount > 0 && (
            <>
              <span className="text-xs text-gray-400 line-through">
                {formatBDT(product.price)}
              </span>
              <span className="text-xs text-green-600 font-semibold">
                -{" "}
                {product.discountType === "percent"
                  ? `${product.discountAmount}%`
                  : formatBDT(product.flatDiscount)}{" "}
                off
              </span>
            </>
          )}
        </div>
      </div>

      {/* Add to Cart Button */}
      <div className="px-4 pb-5 bg-gray-50 space-y-2">
        {cartError && (
          <p className="text-xs text-red-500 text-center">{cartError}</p>
        )}
        <button
          onClick={handleAddToCart}
          disabled={addingToCart || cartAdded}
          className="relative p-[1.5px] rounded-xl overflow-hidden transition-all active:translate-y-0.5 w-full disabled:opacity-70"
          style={{ background: "linear-gradient(135deg, #f97316, #fb923c)" }}
        >
          <div className="bg-white rounded-[11px] w-full h-full py-3 flex justify-center items-center">
            <span className="font-bold text-sm text-orange-500">
              {addingToCart
                ? "Adding..."
                : cartAdded
                  ? "Added!"
                  : "Add to Cart"}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-10 bg-gray-100" />
      <div className="h-52 bg-gray-100" />
      <div className="px-4 py-4 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-1/2" />
      </div>
      <div className="px-4 pb-5 bg-gray-50 pt-3 space-y-3">
        <div className="h-8 bg-gray-200 rounded-lg w-2/3" />
        <div className="h-10 bg-gray-200 rounded-xl w-full" />
      </div>
    </div>
  );
}

// --- Main Page ---
export default function MyWishlistPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rawDebug, setRawDebug] = useState(null);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await clientFetchAPI("/customer/wishlists", "GET");

      // Show raw response on screen so we can see the exact shape
      setRawDebug(res);

      const payload = res?.data ?? res ?? {};
      const rawItems =
        payload.wishlists ??
        payload.wishlistItems ??
        payload.cartItems ??
        payload.items ??
        payload.data ??
        (Array.isArray(payload) ? payload : []);

      setProducts(rawItems.map(mapWishlistItem));
    } catch (err) {
      setError(err.message || "Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    const snapshot = [...products];
    setProducts((prev) => prev.filter((p) => p.id !== id));
    fireWishlistRemoved(); // fire immediately with optimistic update
    try {
      await clientFetchAPI(`/customer/wishlists/${id}`, "DELETE");
    } catch (err) {
      setProducts(snapshot);
      fireWishlistAdded(); // rollback the count
      setError("Failed to remove item. Please try again.");
      console.error("[Wishlist] remove error:", err);
    }
  };

  const handleAddToCart = async (product) => {
    if (!product.variantId) {
      throw new Error("Variant not found for this item");
    }
    await clientFetchAPI("/customer/carts", "POST", {
      variant_id: product.variantId,
      quantity: product.quantity,
    });
    fireCartAdded();
  };

  return (
    <div className="lg:min-h-screen dp bg-gray-50">
      <title>My Wishlist - Tekzo Dashboard</title>
      <div className="">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
          My Wishlist
          {!loading && (
            <span className="ml-3 text-base font-medium text-gray-400">
              ({products.length} item{products.length !== 1 ? "s" : ""})
            </span>
          )}
        </h1>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl px-6 py-4 text-red-600 text-sm font-medium mb-6">
            ⚠️ {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-gray-400 border border-gray-100">
            <p className="text-lg font-semibold">Your wishlist is empty</p>
            <p className="text-sm mt-2">
              Browse products and click the heart icon to save them here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <WishlistCard
                key={product.id}
                product={product}
                onRemove={handleRemove}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
