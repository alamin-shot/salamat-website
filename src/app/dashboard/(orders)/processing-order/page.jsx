"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import clientFetchAPI from "@/utils/clientFetchAPI";

// --- Table Header Columns ---
const columns = ["Order#", "Place On", "Qty", "Total", "Status"];

// --- Empty State ---
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="bg-white rounded-xl p-8 flex flex-col items-center gap-2 shadow-sm">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-14 h-14 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <p className="text-xs text-gray-400 font-bold tracking-widest uppercase">
          No Orders Found
        </p>
      </div>
      <p className="text-sm text-gray-400 mt-1">Nothing to show here</p>
    </div>
  );
}

// --- Skeleton Row ---
function SkeletonRow() {
  return (
    <tr className="border-t border-gray-100">
      {Array.from({ length: 5 }).map((_, i) => (
        <td key={i} className="px-6 py-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        </td>
      ))}
    </tr>
  );
}

//  ${order?.status?.name === "Rejected" ? "text-red-600 bg-red-50" : order?.status?.name === "Approved" ? "bg-emerald-50 text-emerald-600" : ""}

const OrderStatusBadge = (status) => {
  switch (status?.name?.toLowerCase()) {
    case "delivered":
      return "bg-emerald-100 text-emerald-700";
    case "pending":
      return "bg-yellow-100 text-yellow-700";
    case "processing":
      return "bg-blue-100 text-blue-700";
    case "cancelled":
      return "bg-red-100 text-red-700";
    case "shipped":
      return "bg-purple-100 text-purple-700";
    case "rejected":
      return "text-red-600 bg-red-50";
    case "approved":
      return "bg-emerald-50 text-emerald-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

// --- Payment Status Badge ---
function PaymentStatusBadge({ status }) {
  const styles = {
    Online: "bg-green-500 text-white",
    Unpaid: "bg-orange-400 text-white",
    Paid: "bg-green-500 text-white",
    COD: "bg-gray-400 text-white",
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] ?? "bg-gray-100 text-gray-500"}`}
    >
      {status}
    </span>
  );
}

// --- Single Order Row ---
function OrderRow({ order }) {
  return (
    <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-150 cursor-pointer">
      <td className="px-6 py-4 text-sm font-semibold">
        <Link
          href={`/dashboard/order-status/${order.id}`}
          className="text-blue-500 hover:underline"
        >
          {order.invoice_number}
        </Link>
      </td>
      <td className="px-6 py-4 text-sm text-gray-500">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          <span className="block font-medium text-gray-700">
            {order.created_at
              ? new Date(order.created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "N/A"}
          </span>
        </Link>
      </td>
      <td className="px-6 py-4 text-sm text-gray-700 text-center">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          {order.total_quantity ?? "-"}
        </Link>
      </td>
      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          {order.grand_total} TK
        </Link>
      </td>
      <td className="px-6 py-4">
        <Link
          href={`/dashboard/order-status/${order.id}`}
          className="flex items-center gap-2 flex-wrap"
        >
          <span className="text-xs text-gray-400">Order Status :</span>
          <span
            className={`text-xs px-1.5 py-0.5 rounded capitalize ${OrderStatusBadge(order.status)}`}
          >
            {order?.status?.name || "N/A"}
          </span>
          {/*<OrderStatusBadge status={OrderStatusBadge(order?.status)}/>*/}
          <div className="flex items-center gap-3 text-xs text-gray-400">
            {/* Payment Method Section */}
            <div className="flex items-center gap-1">
              <span>Payment Method :</span>
              <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">
                {order?.payment_status?.method}
              </span>
            </div>

            {/* Status Section with Conditional Red BG */}
            <div className="flex items-center gap-1">
              <span>payment Status :</span>
              <span
                className={`px-1.5 py-0.5 rounded uppercase tracking-wide ${order?.payment_status?.status?.toLowerCase() === "cancelled" ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"}`}
              >
                {order?.payment_status?.status}
              </span>
            </div>
          </div>

          {/*<PaymentStatusBadge status={order.paymentStatus} />*/}
        </Link>
      </td>
    </tr>
  );
}

// --- Main Page ---
export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await clientFetchAPI("/customer/orders?status=5", "GET");
        setOrders(data?.data ?? []);
      } catch (err) {
        setError(err.message || "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toString().includes(search) ||
      order?.orderStatus.toLowerCase().includes(search.toLowerCase()) ||
      order?.paymentStatus.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="lg:min-h-screen dp bg-gray-50">
      <title>Processing Orders - Tekzo Dashboard</title>
      <div className="">
        <h1 className="text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight capitalize">
          Order History
        </h1>

        <div className="lg:bg-gray-100 rounded-3xl lg:p-6 lg:shadow-sm">
          {/* Search Bar */}
          <div className="relative mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white rounded-xl pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-orange-400 transition"
            />
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
              {error}
            </div>
          )}

          {/* Table */}
          <div className="bg-white rounded-2xl overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-white">
                  {columns.map((col) => (
                    <th
                      key={col}
                      className="px-6 py-4 text-left text-sm font-semibold text-gray-400"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
                <tr>
                  <td colSpan={5}>
                    <div className="h-px bg-gray-100 mx-6" />
                  </td>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <SkeletonRow key={i} />
                  ))
                ) : filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <OrderRow key={order.id} order={order} />
                  ))
                ) : (
                  <tr>
                    <td colSpan={5}>
                      <EmptyState />
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
