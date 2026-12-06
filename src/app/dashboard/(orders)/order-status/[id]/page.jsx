"use client";

import clientFetchAPI from "@/utils/clientFetchAPI";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

// --- Status Steps (stepper bar) ---
const STATUS_STEPS = ["Pending", "Approved", "Processing", "OnWay", "Complete", "Return"];

// --- All steps with code + message ---
const STEPS = [
  {
    code: 2,
    label: "Pending",
    message:
      "We wanted to inform you that your recent order with TEKZO is currently Pending. Our team is reviewing the details and working diligently to confirm your order. We'll notify you as soon as it progresses to the next stage.",
  },
  {
    code: 3,
    label: "Rejected",
    message:
      "We're sorry to inform you that your order with TEKZO has been Rejected. This may be due to incomplete information, stock issues, or other verification problems. Please contact support if you believe this is a mistake.",
  },
  {
    code: 4,
    label: "Approved",
    message:
      "Congratulations ! Your order with TEKZO has been Confirmed. Our fulfillment team is now preparing your items for the next step. You'll receive an update once your order moves into processing.",
  },
  {
    code: 5,
    label: "Processing",
    message:
      "Your order with TEKZO is now Processing. Our team is carefully packing and preparing your items to ensure everything meets our quality standards. We'll let you know as soon as it ships.",
  },
  {
    code: 6,
    label: "OnWay",
    message: "Exciting update! Your order with TEKZO has been Shipped. It's on its way to your delivery address, and you can expect it soon.",
  },
  {
    code: 7,
    label: "Complete",
    message: "Your order with TEKZO has been successfully Delivered. We hope you enjoy your purchase!",
  },
  {
    code: 9,
    label: "Return",
    message: "Your order has been returned successfully. If you have any questions, please contact our support team.",
  },
];

// Helper: get message by status name
function getStatusMessage(statusName) {
  const found = STEPS.find((s) => s.label === statusName);
  return found?.message ?? "";
}

// --- CheckIcon ---
function CheckIcon({ active }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-3 h-3 lg:w-4 lg:h-4 ${active ? "text-white" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

// --- CrossIcon (for Rejected state) ---
function CrossIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 lg:w-4 lg:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

// --- Order Status Stepper ---
function OrderStepper({ currentStatus }) {
  const isRejected = currentStatus === "Rejected";
  const currentIndex = STATUS_STEPS.indexOf(currentStatus);

  return (
    <>
      {/* Mobile: vertical stepper */}
      <div className="flex flex-col gap-0 px-2 py-4 md:hidden">
        {STATUS_STEPS.map((step, index) => {
          // When rejected: only first step (Pending) is shown as rejected, rest are disabled
          const isFirstStep = index === 0;
          const isCompleted = !isRejected && index < currentIndex;
          const isActive = !isRejected && index === currentIndex;
          const isDisabled = isRejected && !isFirstStep;
          const isRejectedStep = isRejected && isFirstStep;
          const isLast = index === STATUS_STEPS.length - 1;

          return (
            <div key={step} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all
                    ${isRejectedStep ? "bg-red-500" : isActive ? "bg-secondary" : isCompleted ? "bg-secondary" : "bg-white border border-gray-300"}
                    ${isDisabled ? "opacity-40" : ""}
                  `}
                >
                  {isRejectedStep ? <CrossIcon /> : <CheckIcon active={isActive || isCompleted} />}
                </div>
                {!isLast && <div className={`w-0.5 h-8 mt-0.5 ${!isRejected && index < currentIndex ? "bg-secondary" : "bg-gray-300"}`} />}
              </div>
              <div className="pt-1.5 pb-6">
                <span
                  className={`text-sm font-medium bg-white border rounded-lg px-3 py-1 shadow-sm
                  ${isRejectedStep ? "text-red-500 border-red-200" : "text-gray-600 border-gray-200"}
                  ${isDisabled ? "opacity-40" : ""}
                `}
                >
                  {isRejectedStep ? "Rejected" : step === "Approved" ? "Confirmed" : step === "OnWay" ? "Shipped" : step === "Complete" ? "Delivered" : step}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* md+: horizontal stepper */}
      <div className="hidden md:flex items-center w-full px-4 py-6">
        {STATUS_STEPS.map((step, index) => {
          const isFirstStep = index === 0;
          const isCompleted = !isRejected && index < currentIndex;
          const isActive = !isRejected && index === currentIndex;
          const isDisabled = isRejected && !isFirstStep;
          const isRejectedStep = isRejected && isFirstStep;
          const isLast = index === STATUS_STEPS.length - 1;

          return (
            <div key={step} className={`flex items-center flex-1 last:flex-none ${isDisabled ? "opacity-40" : ""}`}>
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-all
                    ${isRejectedStep ? "bg-red-500" : isActive ? "bg-secondary" : isCompleted ? "bg-secondary" : "bg-white border border-gray-300"}
                  `}
                >
                  {isRejectedStep ? <CrossIcon /> : <CheckIcon active={isActive || isCompleted} />}
                </div>
                <span
                  className={`text-xs lg:text-sm font-medium bg-white border rounded-lg px-2 lg:px-3 py-1 shadow-sm whitespace-nowrap
                  ${isRejectedStep ? "text-red-500 border-red-200" : "text-gray-600 border-gray-200"}
                `}
                >
                  {isRejectedStep ? "Rejected" : step === "Approved" ? "Confirmed" : step === "OnWay" ? "Shipped" : step === "Complete" ? "Delivered" : step}
                </span>
              </div>
              {!isLast && (
                <div className="flex-1 h-0.5 mx-1 mb-8">
                  <div className={`h-full transition-all ${!isRejected && index < currentIndex ? "bg-secondary" : "bg-gray-300"}`} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

// --- Order Timeline ---
function OrderTimeline({ timeline }) {
  return (
    <div className="mt-2">
      <h2 className="text-base font-semibold text-gray-700 mb-4">Order Timeline</h2>
      <div className="flex flex-col gap-4">
        {timeline.map((item, idx) => (
          <div key={idx} className="flex flex-col md:flex-col lg:flex-row items-start gap-2 lg:gap-4 ">
            <div className="flex flex-row lg:flex-col items-center lg:items-end gap-2 lg:gap-0 lg:min-w-[100px] lg:text-right">
              <p className="text-xs sm:text-sm font-bold text-gray-700">{item.date}</p>
              <p className="text-[10px] sm:text-xs text-gray-400">{item.time}</p>
            </div>
            <div className="hidden lg:flex mt-1 flex-shrink-0">
              <div className={`w-4 h-4 rounded-full ${item.status === "Rejected" ? "bg-red-500" : "bg-secondary"}`} />
            </div>
            <div className="flex-1 min-w-0 ">
              <div className="flex items-center gap-2 mb-1 lg:block">
                <div className={`w-3 h-3 rounded-full flex-shrink-0 lg:hidden ${item.status === "Rejected" ? "bg-red-500" : "bg-secondary"}`} />
                <p className={`text-xs sm:text-sm font-semibold ${item.status === "Rejected" ? "text-red-500" : "text-gray-700"}`}>{item.status}</p>
              </div>
              <p className="text-xs sm:text-sm  text-gray-500 leading-relaxed">{item.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Your Order Summary ---
function OrderSummary({ subtotal, shipping }) {
  const total = subtotal + shipping;
  return (
    <div className="mt-8">
      <h2 className="text-base font-semibold text-gray-700 mb-4">Your Order</h2>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium">৳ {subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span className="font-medium">৳ {shipping.toFixed(2)}</span>
        </div>
        <div className="h-px bg-gray-200 my-1" />
        <div className="flex justify-between text-sm font-bold text-gray-800">
          <span>Total</span>
          <span>৳ {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

// --- Main Page ---
export default function OrderStatus() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const data = await clientFetchAPI(`/customer/orders/${id}/detail`, "GET");
        const raw = data?.data;

        const currentStatus = raw?.status?.name ?? "Pending";
        const isRejected = currentStatus === "Rejected";

        // For Rejected: only show Pending + Rejected in timeline
        // For others: show all steps up to current
        let timeline;

        if (isRejected) {
          timeline = [
            {
              date: raw?.date,
              time: raw?.time,
              status: "Rejected",
              message: getStatusMessage("Rejected"),
            },
            // {
            //   date: raw?.date,
            //   time: raw?.time,
            //   status: "Pending",
            //   message: getStatusMessage("Pending"),
            // },
          ];
        } else {
          const currentStepIndex = STEPS.findIndex((s) => s.label === currentStatus);
          // Exclude "Rejected" from normal flow timeline
          const normalSteps = STEPS.filter((s) => s.label !== "Rejected");
          const normalIndex = normalSteps.findIndex((s) => s.label === currentStatus);

          timeline = normalSteps
            .slice(0, normalIndex + 1)
            .reverse()
            .map((step) => ({
              date: raw?.date,
              time: raw?.time,
              status: step.label,
              message: step.message,
            }));
        }

        setOrder({
          id: raw?.id,
          invoiceNumber: raw?.invoiceNumber,
          date: raw?.date,
          time: raw?.time,
          currentStatus,
          subtotal: raw?.subTotal ?? 0,
          shipping: raw?.shippingCharge ?? 0,
          timeline,
        });
      } catch (err) {
        setError(err.message || "Failed to load order.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Loading order...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500 text-sm">{error ?? "Order not found."}</p>
      </div>
    );
  }

  return (
    <div className="lg:min-h-screen dp bg-gray-50">
      <h1 className="text-xl lg:text-2xl font-extrabold text-gray-700 mb-6 lg:mb-8 tracking-tight">Order Status</h1>

      <div className="bg-gray-100 rounded-3xl p-4 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4 gap-2">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="text-xs sm:text-sm font-semibold text-blue-500">#{order.invoiceNumber}</span>

            <div className="flex items-center gap-1 sm:gap-1.5 text-blue-500 cursor-pointer hover:text-blue-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="text-xs sm:text-sm font-medium">Chat with Us</span>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <p className="text-xs sm:text-sm font-semibold text-gray-700">{order.date}</p>
            <p className="text-[10px] sm:text-xs text-gray-400">{order.time}</p>
          </div>
        </div>

        <div className="h-px bg-gray-300 mb-2" />
        <OrderStepper currentStatus={order.currentStatus} />
        <div className="h-px bg-gray-200 my-4" />
        <OrderTimeline timeline={order.timeline} />
        <div className="h-px bg-gray-200 my-6" />
        <OrderSummary subtotal={order.subtotal} shipping={order.shipping} />
      </div>
    </div>
  );
}
