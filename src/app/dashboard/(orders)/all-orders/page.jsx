"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { ChevronLeft, ChevronRight, Download, X, Loader2 } from "lucide-react";

const TERMINAL_STATUSES = ["rejected", "cancelled", "delivered"];
const columns = [
  "Order#",
  "Place On",
  "Qty",
  "Total",
  "Paid",
  "Due Amount",
  "Status",
  "Actions",
];

// ─── Pay Now Modal ────────────────────────────────────────────────────────────
const PAYMENT_METHODS = [
  { id: "online", label: "SSL COMMERZ", image: "/ssl-commarz-icon.png" },
  { id: "bkash", label: "bKash", image: "/ecommerce-brand-logo/bkash.svg" },
];

function PayNowModal({ order, onClose }) {
  const maxAmount = Number(order.due_amount) || 0;

  const [selected, setSelected] = useState(null);
  const [amount, setAmount] = useState(String(maxAmount));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const parsedAmount = Number(amount);
  const amountError =
    amount !== "" && (isNaN(parsedAmount) || parsedAmount <= 0)
      ? "Enter a valid amount."
      : parsedAmount > maxAmount
        ? `Amount cannot exceed ৳${maxAmount.toLocaleString()}.`
        : null;

  const handlePay = async () => {
    if (!selected || amountError || !amount) return;
    setLoading(true);
    setError(null);
    try {
      const res = await clientFetchAPI(
        `/customer/orders/${order.id}/repay`,
        "POST",
        { payment_method: selected, amount: parsedAmount },
      );
      if (res?.url) {
        window.location.href = res.url;
      } else {
        setError("Payment URL not received. Please try again.");
      }
    } catch (err) {
      setError(err.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
        >
          <X size={14} className="text-gray-500" />
        </button>

        <h3 className="text-base font-bold text-gray-800 mb-1">Pay Now</h3>
        <p className="text-xs text-gray-400 mb-4">
          Order{" "}
          <span className="font-mono text-gray-600">
            {order.invoice_number}
          </span>
        </p>

        {/* Due Amount display */}
        <div className="flex items-center justify-between bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-5">
          <span className="text-xs font-semibold text-red-400 uppercase tracking-widest">
            Due Amount
          </span>
          <span className="text-lg font-extrabold text-red-500">
            ৳{maxAmount.toLocaleString()}
          </span>
        </div>

        {/* Amount Input */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
            Amount to Pay
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
              ৳
            </span>
            <input
              type="number"
              min={1}
              max={maxAmount}
              value={amount}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "" || Number(val) <= maxAmount) setAmount(val);
              }}
              className={`w-full pl-8 pr-4 py-2.5 rounded-xl border text-sm font-semibold text-gray-800 outline-none transition ${
                amountError
                  ? "border-red-400 bg-red-50 focus:ring-1 focus:ring-red-300"
                  : "border-gray-200 bg-gray-50 focus:border-orange-400 focus:ring-1 focus:ring-orange-100"
              }`}
              placeholder={`Max ৳${maxAmount.toLocaleString()}`}
            />
          </div>
          {amountError ? (
            <p className="text-xs text-red-500 mt-1">{amountError}</p>
          ) : (
            <p className="text-xs text-gray-400 mt-1">
              Max payable: ৳{maxAmount.toLocaleString()}
            </p>
          )}
        </div>

        {/* Payment Method */}
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
          Select payment method
        </p>

        <div className="flex flex-col gap-3 mb-5">
          {PAYMENT_METHODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelected(m.id)}
              className={`flex items-center gap-4 border-2 rounded-xl px-4 py-3 transition ${
                selected === m.id
                  ? "border-orange-400 bg-orange-50"
                  : "border-gray-200 hover:border-gray-300 bg-white"
              }`}
            >
              <Image
                src={m.image}
                alt={m.label}
                width={60}
                height={28}
                className="h-7 w-auto object-contain"
                unoptimized
              />
              <span className="text-sm font-semibold text-gray-700">
                {m.label}
              </span>
              <span
                className={`ml-auto w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                  selected === m.id
                    ? "border-orange-500 bg-orange-500"
                    : "border-gray-300"
                }`}
              />
            </button>
          ))}
        </div>

        {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

        <button
          onClick={handlePay}
          disabled={!selected || !!amountError || !amount || loading}
          className="w-full py-3 rounded-xl bg-primary hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-bold transition flex items-center justify-center gap-2"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {loading
            ? "Redirecting..."
            : `Pay ৳${parsedAmount > 0 ? Number(parsedAmount).toLocaleString() : "—"}`}
        </button>
      </div>
    </div>
  );
}

// ─── Invoice Download ─────────────────────────────────────────────────────────
async function downloadInvoice(invoiceNumber) {
  const apiBase = process.env.NEXT_PUBLIC_API_URL;
  const url = `${apiBase}/customer/invoice-download?invoice_number=${encodeURIComponent(invoiceNumber)}`;
  const response = await fetch(url);
  const blob = await response.blob();
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = `Invoice-${invoiceNumber}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(blobUrl);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function paymentStatusClass(status) {
  switch (status?.toLowerCase()) {
    case "successful":
      return "bg-emerald-100 text-emerald-700";
    case "partially paid":
      return "bg-orange-100 text-orange-600";
    case "initiated":
      return "bg-blue-100 text-blue-600";
    case "processing":
      return "bg-yellow-100 text-yellow-700";
    case "failed":
      return "bg-red-100 text-red-600";
    case "cancelled":
      return "bg-gray-200 text-gray-600";
    case "unsuccessful":
      return "bg-red-50 text-red-400";
    default:
      return "bg-gray-100 text-gray-500";
  }
}

function orderStatusClass(status) {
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
      return "bg-red-50 text-red-600";
    case "approved":
      return "bg-emerald-50 text-emerald-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function canPayNow(order) {
  return Number(order?.due_amount) > 0;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr className="border-t border-gray-100">
      {Array.from({ length: 8 }).map((_, i) => (
        <td key={i} className="px-6 py-4">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        </td>
      ))}
    </tr>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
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

// ─── Order Row ────────────────────────────────────────────────────────────────
function OrderRow({ order, onPayNow }) {
  const [dlLoading, setDlLoading] = useState(false);

  const handleDownload = async (e) => {
    e.preventDefault();
    setDlLoading(true);
    try {
      await downloadInvoice(order.invoice_number);
    } catch {
      alert("Failed to download invoice. Please try again.");
    } finally {
      setDlLoading(false);
    }
  };

  return (
    <tr className="border-t border-gray-100 hover:bg-gray-50 transition-colors duration-150">
      <td className="px-6 py-4 text-sm font-semibold">
        <Link
          href={`/dashboard/order-status/${order.id}`}
          className="text-blue-500 hover:underline"
        >
          {order.invoice_number}
        </Link>
      </td>

      <td className="px-6 py-4 text-sm text-gray-500">
        <Link
          href={`/dashboard/order-status/${order.id}`}
          className="block font-medium text-gray-700"
        >
          {order.created_at
            ? new Date(order.created_at).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
            : "N/A"}
        </Link>
      </td>

      <td className="px-6 py-4 text-sm text-gray-700 text-center">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          {order.total_quantity ?? "-"}
        </Link>
      </td>

      <td className="px-6 py-4 text-sm font-semibold text-gray-800">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          ৳{Number(order.grand_total).toLocaleString()}
        </Link>
      </td>

      <td className="px-6 py-4 text-sm font-semibold">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          {order.payable_amount != null ? (
            <span className="text-emerald-600">
              ৳{Number(order.payable_amount).toLocaleString()}
            </span>
          ) : (
            <span className="text-gray-300">—</span>
          )}
        </Link>
      </td>

      <td className="px-6 py-4 text-sm font-semibold">
        <Link href={`/dashboard/order-status/${order.id}`} className="block">
          {order.due_amount != null ? (
            <span
              className={
                order.due_amount > 0 ? "text-red-500" : "text-emerald-600"
              }
            >
              ৳{Number(order.due_amount).toLocaleString()}
            </span>
          ) : (
            <span className="text-gray-300">—</span>
          )}
        </Link>
      </td>

      <td className="px-6 py-4">
        <Link
          href={`/dashboard/order-status/${order.id}`}
          className="flex items-center gap-2 flex-wrap"
        >
          <span
            className={`text-xs px-2 py-0.5 rounded-full capitalize font-semibold ${orderStatusClass(order.status)}`}
          >
            {order?.status?.name || "N/A"}
          </span>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-medium">
              {order?.payment_status?.method}
            </span>
            {order?.payment_status?.status && (
              <span
                className={`px-1.5 py-0.5 rounded font-medium ${paymentStatusClass(order.payment_status.status)}`}
              >
                {order.payment_status.status}
              </span>
            )}
          </div>
        </Link>
      </td>

      {/* Actions */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          {/* Invoice Download */}
          <button
            onClick={handleDownload}
            disabled={dlLoading}
            title="Download Invoice"
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 px-2.5 py-1.5 rounded-lg transition"
          >
            {dlLoading ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Download size={12} />
            )}
            Invoice
          </button>

          {/* Pay Now */}
          {canPayNow(order) && (
            <button
              onClick={() => onPayNow(order)}
              className="flex items-center gap-1.5 text-xs font-bold text-white bg-primary hover:bg-orange-600 px-2.5 py-1.5 rounded-lg transition"
            >
              Pay Now
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
function Pagination({ page, lastPage, total, onPageChange }) {
  if (lastPage <= 1) return null;
  const pages = Array.from({ length: lastPage }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between px-2 pt-5">
      <p className="text-xs text-gray-400">
        Page <span className="font-semibold text-gray-600">{page}</span> of{" "}
        <span className="font-semibold text-gray-600">{lastPage}</span>
        &nbsp;·&nbsp; Total{" "}
        <span className="font-semibold text-gray-600">{total}</span> orders
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition"
        >
          <ChevronLeft size={15} />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold transition border ${
              p === page
                ? "bg-primary text-white border-orange-500"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === lastPage}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 transition"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [payingOrder, setPayingOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await clientFetchAPI(
          `/customer/orders?page=${page}`,
          "GET",
        );
        setOrders(data?.data ?? []);
        setLastPage(data?.last_page ?? 1);
        setTotal(data?.total ?? 0);
      } catch (err) {
        setError(err.message || "Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [page]);

  const filteredOrders = orders.filter((order) => {
    const q = search.toLowerCase();
    return (
      order.invoice_number?.toLowerCase().includes(q) ||
      order.status?.name?.toLowerCase().includes(q) ||
      order.payment_status?.method?.toLowerCase().includes(q)
    );
  });

  const handlePageChange = (p) => {
    if (p < 1 || p > lastPage) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="lg:min-h-screen bg-gray-50 dp">
      <title>All Orders - Tekzo Dashboard</title>
      {payingOrder && (
        <PayNowModal order={payingOrder} onClose={() => setPayingOrder(null)} />
      )}

      <h1 className="text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight capitalize">
        Order History
      </h1>

      <div className="lg:bg-gray-100 rounded-3xl lg:p-6 lg:shadow-sm">
        {/* Search */}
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
            placeholder="Search by invoice, status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white rounded-xl pl-10 pr-4 py-3 text-sm text-gray-700 placeholder-gray-400 border border-gray-200 focus:outline-none focus:ring-1 focus:ring-orange-400 transition"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <div className="bg-white rounded-2xl overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white">
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-6 py-4 text-left text-sm font-semibold text-gray-400 whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
              <tr>
                <td colSpan={8}>
                  <div className="h-px bg-gray-100 mx-6" />
                </td>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <OrderRow
                    key={order.id}
                    order={order}
                    onPayNow={setPayingOrder}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={8}>
                    <EmptyState />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          page={page}
          lastPage={lastPage}
          total={total}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
