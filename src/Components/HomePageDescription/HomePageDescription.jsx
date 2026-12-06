"use client";

import { useState, useRef, useEffect } from "react";
import DescText from "./DescText";
const ecommerceType = process.env.NEXT_PUBLIC_ECOMMERCE_TYPE;

export default function HomePageDescription({ companySetting }) {
  const [isOpen, setIsOpen] = useState(false);
  const [contentHeight, setContentHeight] = useState("0px");
  const contentRef = useRef(null);

  // Dynamically calculate height for a smooth Tailwind transition
  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  return (
    <div className="mt-3 lg:mt-5">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex gap-2 lg:gap-3 items-center py-4 text-lg lg:text-xl font-bold text-gray-600 cursor-pointer outline-none transition-all duration-200 ${
          isOpen ? "rounded-t-lg border-b-transparent" : "rounded-lg"
        }`}
      >
        <span
          className={`text-2xl font-mono transform transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        >
          {isOpen ? "−" : "+"}
        </span>
        {ecommerceType && ecommerceType === "salamat" && (
          <span>More About Salamat</span>
        )}
        {ecommerceType && ecommerceType === "tekzo" && (
          <span>More About Tekzo</span>
        )}
      </button>

      {/* Wrapper for smooth bottom-up transition */}
      <div
        style={{ height: contentHeight }}
        className="overflow-hidden transition-[height] duration-300 ease-in-out"
      >
        {/* Content Area - Full border added here */}
        <div ref={contentRef} className="pb-1">
          <DescText companySetting={companySetting}></DescText>
        </div>
      </div>
    </div>
  );
}
