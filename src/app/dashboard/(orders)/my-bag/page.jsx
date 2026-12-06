"use client";

import { useState, useEffect, useRef } from "react";

import clientFetchAPI from "@/utils/clientFetchAPI";
import Link from "next/link";
import { fireCartRemoved, fireCartAdded } from "@/context/CounterContext";

// --- Helpers ---
function formatBDT(amount) {
  return `৳ ${amount.toLocaleString("en-BD", { minimumFractionDigits: 2 })}`;
}

/**
 * Map a single cartItem from the new API shape to internal shape.
 *
 * New API shape (data.cartItems[]):
 * {
 *   id, isSelect (boolean), product { name, image },
 *   brand { id, name }, category { id, name },
 *   quantity, discountType, discountAmount, maxRetailPrice, total,
 *   variant [{ id, variant_id, name, value }],
 *   giftProduct { id, product_name, product_image },
 *   productCare { id, name, value (care plan price) }
 * }
 */
function mapCartItem(item) {
  const mrp = item.maxRetailPrice ?? 0;
  const discountType = item.discountType ?? "none";
  const discountAmount = item.discountAmount ?? 0;

  // Compute effective unit price after discount
  let discountedPrice = mrp;
  if (discountType === "percent" && discountAmount > 0) {
    discountedPrice = mrp - (mrp * discountAmount) / 100;
  } else if (discountType === "fixed" && discountAmount > 0) {
    discountedPrice = mrp - discountAmount;
  }

  // Flat discount equivalent (for display)
  const flatDiscount = mrp - discountedPrice;

  return {
    id: item.id,
    name: item.product?.name || "Unknown Product",
    category: item.category?.name || "",
    brand: item.brand?.name || "",
    image: item.product?.image || "",
    price: mrp, // original MRP
    discountedPrice, // price after discount
    flatDiscount, // discount amount in BDT
    quantity: item.quantity ?? 1,
    selected: item.isSelect === true || item.isSelect === 1,
    discountType,
    isPreOwned: item?.isPreOwned,
    discountAmount,
    total: item.total ?? discountedPrice * (item.quantity ?? 1),
    variants: item.variant || [],
    giftProduct: item.giftProduct || null,
    productCare: item.productCare || null,
  };
}

// --- Sub-components ---
function QuantityButton({ onClick, label, preOwned }) {
  return (
    <>
      {preOwned ? (
        <button
          title="Sorry! You can't buy more than 1 product at a time."
          disabled={true} // or your condition, e.g., disabled={isLoading}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 transition-all duration-200 font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed enabled:hover:bg-primary enabled:hover:text-white enabled:hover:border-orange-500"
        >
          {label}
        </button>
      ) : (
        <button
          onClick={onClick}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white hover:border-orange-500 transition-all duration-200 font-bold text-sm"
        >
          {label}
        </button>
      )}
    </>
  );
}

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

function ProductCard({ product, onRemove, onQuantityChange, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 h-fit">
      {/* Card Header */}

      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <button
          onClick={() => onSelect(product.id)}
          className="flex items-center gap-2 group"
        >
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${product.selected ? "border-orange-500 bg-orange-500" : "border-gray-300 bg-white"}`}
          >
            {product.selected && (
              <div className="w-2 h-2 rounded-full bg-white" />
            )}
          </div>
          <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">
            Select
          </span>
        </button>
        <button
          onClick={() => onRemove(product.id)}
          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-200"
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
      <div className="px-4 py-4 bg-white">
        <h3 className="font-bold text-gray-900 text-base line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-400 mt-0.5">
          {product.category}
          {product.brand ? ` · ${product.brand}` : ""}
        </p>
        <VariantBadges variants={product.variants} />
      </div>
      {/* Price & Quantity */}
      <div className="px-4 pb-5 bg-gray-50 space-y-3 pt-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-500 w-16">Price:</span>
          <>
            <span className="bg-primary text-white text-sm font-bold px-3 py-1 rounded-lg">
              {formatBDT(product.discountedPrice)}
            </span>
            {product.flatDiscount > 0 && (
              <>
                <span className="text-xs text-gray-400 line-through">
                  {formatBDT(product.price)}
                </span>
                <span className="text-xs text-green-600 font-semibold">
                  -
                  {product.discountType === "percent"
                    ? `${product.discountAmount}%`
                    : formatBDT(product.flatDiscount)}{" "}
                  off
                </span>
              </>
            )}
          </>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 w-16">Qty:</span>
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-2 py-1">
            <QuantityButton
              label="−"
              onClick={() => onQuantityChange(product.id, -1)}
              preOwned={product?.isPreOwned}
            />
            <span className="text-sm font-bold text-gray-800 w-4 text-center">
              {product.quantity}
            </span>
            <QuantityButton
              label="+"
              onClick={() => onQuantityChange(product.id, 1)}
              preOwned={product?.isPreOwned}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ products }) {
  const selectedProducts = products.filter((p) => p.selected);

  // Always use offer/discounted price — care is a separate add-on
  const subtotal = selectedProducts.reduce(
    (sum, p) => sum + p.discountedPrice * p.quantity,
    0,
  );

  // Gift items carry the parent product's quantity
  const giftItems = selectedProducts
    .filter((p) => p.giftProduct)
    .map((p) => ({ ...p.giftProduct, quantity: p.quantity }));

  // Care cost = (care % / 100) × MRP × qty (care is always based on MRP)
  const careItems = selectedProducts.filter((p) => p.productCare);
  const totalCareCost = careItems.reduce((sum, p) => {
    const carePercentage = parseFloat(p.productCare?.value || 0);
    return sum + (carePercentage / 100) * p.price * p.quantity;
  }, 0);

  const computedGrandTotal = subtotal + totalCareCost;

  return (
    <div className="space-y-4 w-full lg:w-[400px]">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900 text-base">Order Summary</h2>
        </div>
        <div className="grid grid-cols-4 px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          <span className="col-span-2">Product</span>
          <span className="text-center">Qty</span>
          <span className="text-right">Total</span>
        </div>
        <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
          {selectedProducts.length === 0 ? (
            <div className="px-6 py-6 text-sm text-gray-400 text-center">
              No items selected
            </div>
          ) : (
            <>
              {/* Regular products */}
              {selectedProducts.map((product) => (
                <div
                  key={product.id}
                  className="grid grid-cols-4 px-6 py-4 items-center"
                >
                  <div className="col-span-2">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                      {product.name}
                    </p>
                    {product.variants?.[0] && (
                      <p className="text-xs text-gray-400">
                        {product.variants[0].value}
                      </p>
                    )}
                  </div>
                  <span className="text-sm text-gray-600 text-center font-medium">
                    ×{product.quantity}
                  </span>
                  {/* Row total: use regular MRP for items with care, use MRP for items without care */}
                  <span className="text-sm font-bold text-gray-900 text-right">
                    {formatBDT(product.discountedPrice * product.quantity)}
                  </span>
                </div>
              ))}

              {/* Gift items */}
              {giftItems.length > 0 && (
                <>
                  {giftItems.map((gift, idx) => (
                    <div
                      key={`gift-${idx}`}
                      className="grid grid-cols-4 px-6 py-4 items-center bg-amber-50"
                    >
                      <div className="col-span-2">
                        <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                          {gift.product_name || "Gift Item"}
                        </p>
                        {gift.product_color && (
                          <p className="text-xs text-gray-400">
                            Color: {gift.product_color}
                          </p>
                        )}
                      </div>
                      <span className="text-sm text-gray-600 text-center font-medium">
                        ×1
                      </span>
                      <span className="text-sm font-bold text-green-600 text-right">
                        Free Gift
                      </span>
                    </div>
                  ))}
                </>
              )}
            </>
          )}
        </div>

        {/* Subtotal — full MRP, no discount */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <span className="text-sm font-semibold text-gray-600">Subtotal</span>
          <span className="text-base font-bold text-gray-900">
            {formatBDT(subtotal)}
          </span>
        </div>

        {/* Product Care Items */}
        {careItems.length > 0 && (
          <>
            {careItems.map((item, idx) => {
              const carePercentage = parseFloat(item.productCare?.value || 0);
              const careCostPerUnit = (carePercentage / 100) * item.price;
              const careCostForQuantity = careCostPerUnit * item.quantity;
              return (
                <div
                  key={`care-${idx}`}
                  className="px-6 py-3 border-t border-gray-100 bg-blue-50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="text-sm font-semibold text-gray-600">
                        {item.productCare?.name || "Care Plan"}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">
                        {carePercentage}% of ৳
                        {item.price.toLocaleString("en-BD", {
                          minimumFractionDigits: 2,
                        })}{" "}
                        × {item.quantity} qty
                      </p>
                    </div>
                    <span className="text-sm font-bold text-blue-600 ml-4">
                      + {formatBDT(careCostForQuantity)}
                    </span>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {/* Grand Total */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <span className="text-sm font-semibold text-gray-600">
            Grand Total
          </span>
          <span className="text-base font-bold text-orange-500">
            {formatBDT(computedGrandTotal)}
          </span>
        </div>
      </div>
      <Link
        href={"/"}
        className="inline-block text-center w-full py-4 bg-gray-900 text-white font-bold text-sm tracking-widest rounded-2xl hover:bg-gray-700 transition-colors"
      >
        CONTINUE SHOPPING
      </Link>
      <Link
        href="/checkout"
        className="inline-block text-center w-full py-4 bg-primary text-white font-bold text-sm tracking-widest rounded-2xl hover:bg-orange-600 transition-colors shadow-lg shadow-orange-100"
      >
        PROCEED TO CHECKOUT
      </Link>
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
        <div className="h-8 bg-gray-200 rounded-xl w-1/2" />
      </div>
    </div>
  );
}

// --- Main Component ---
export default function ShoppingBag() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch cart on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await clientFetchAPI("/customer/carts", "GET");

        // New API shape: { data: { id, subTotal, grandTotal, cartItems: [] } }
        const payload = res?.data ?? {};
        const items = (payload.cartItems || []).map(mapCartItem);
        setProducts(items);
      } catch (err) {
        setError(err.message || "Failed to load cart");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const handleRemove = async (id) => {
    const snapshot = [...products];
    setProducts((prev) => prev.filter((p) => p.id !== id));
    fireCartRemoved(); // optimistic — fire immediately with UI update
    try {
      await clientFetchAPI(`/customer/carts/${id}`, "DELETE");
    } catch (err) {
      setProducts(snapshot);
      fireCartAdded(); // rollback the count
      setError("Failed to remove item. Please try again.");
    }
  };

  const handleSelect = async (id) => {
    const item = products.find((p) => p.id === id);
    if (!item) return;

    const newSelected = !item.selected;

    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, selected: newSelected } : p)),
    );

    try {
      // POST /customer/carts/item/select-toggle
      await clientFetchAPI("/customer/carts/item/select-toggle", "PATCH", {
        cart_item_id: id,
        is_select: newSelected,
      });
    } catch {
      // Rollback on failure
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, selected: item.selected } : p)),
      );
      setError("Failed to update selection. Please try again.");
    }
  };

  const qtyTimers = useRef({});

  const handleQuantityChange = (id, delta) => {
    let newQty;

    // Optimistic UI update (min 1, max 10)
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        newQty = Math.min(10, Math.max(1, p.quantity + delta));
        return { ...p, quantity: newQty };
      }),
    );

    // Debounce API call — wait 500ms after last click before sending
    clearTimeout(qtyTimers.current[id]);
    qtyTimers.current[id] = setTimeout(async () => {
      // Read latest qty from state via functional updater trick
      setProducts((prev) => {
        const item = prev.find((p) => p.id === id);
        if (!item) return prev;

        // Fire API call (not awaited inside setState — side effect only)
        clientFetchAPI(`/customer/carts/${id}`, "PATCH", {
          quantity: item.quantity,
        }).catch(() => {
          setError("Failed to update quantity. Please try again.");
        });

        return prev; // no state change here
      });
    }, 500);
  };
  return (
    <div className="lg:min-h-screen dp bg-gray-50  dp">
      <title>My Shopping Bag - Tekzo Dashboard</title>
      <div className="">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">
          My Shopping Bag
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

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Product Cards */}
          <div className="flex-1 w-full">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SkeletonCard />
                <SkeletonCard />
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center text-gray-400 border border-gray-100">
                <p className="text-lg font-semibold">Your bag is empty</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onRemove={handleRemove}
                    onQuantityChange={handleQuantityChange}
                    onSelect={handleSelect}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px] sticky top-8">
            <OrderSummary products={products} />
          </div>
        </div>
      </div>
    </div>
  );
}
