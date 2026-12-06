"use client";

import React, { useState, useRef, useEffect } from "react";
import { lockScroll, unlockScroll } from "@/utils/scrollLock";
import { createPortal } from "react-dom";
import { RxCross1 } from "react-icons/rx";
import SidebarItems from "./SidebarItems";

const SidebarFunction = ({ children, categories, brands }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [renderContent, setRenderContent] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Ref to store the starting X position of a touch
  const touchStartX = useRef(null);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (isSidebarOpen) {
      setRenderContent(true);
    } else {
      const timer = setTimeout(() => setRenderContent(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isSidebarOpen]);

  const toggleSidebar = () => {
    const nextState = !isSidebarOpen;
    setIsSidebarOpen(nextState);
    if (nextState) { lockScroll(); } else { unlockScroll(); }
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    unlockScroll();
  };

  // --- SWIPE LOGIC ---
  const handleTouchStart = (e) => {
    // Record where the touch started
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (touchStartX.current === null) return;

    const touchCurrentX = e.targetTouches[0].clientX;
    const distance = touchStartX.current - touchCurrentX;

    // If the user swipes from right to left by more than 50px
    if (distance > 50) {
      closeSidebar();
      // Reset the ref so it doesn't trigger multiple times per swipe
      touchStartX.current = null;
    }
  };

  const handleTouchEnd = () => {
    touchStartX.current = null;
  };

  const sidebarContent = (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 z-[9998] ${isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={closeSidebar}
      />

      {/* Sidebar Panel */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={` fixed top-0 left-0 h-screen w-screen bg-white shadow-2xl z-[9999] transform transition-transform duration-500 ease-in-out ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 flex justify-end items-center">
            <button onClick={closeSidebar} className="p-3 bg-gray-100 rounded-full text-black hover:bg-gray-200 transition-colors"
            aria-label="Close sidebar"
            title="Close sidebar">
              <RxCross1 size={24} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-4 scroll-smooth no-scrollbar">{renderContent && <SidebarItems setIsSidebarOpen={setIsSidebarOpen} categories={categories} brands={brands} />}</div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div onClick={toggleSidebar} className="cursor-pointer">
        {children}
      </div>
      {mounted && createPortal(sidebarContent, document.body)}
    </>
  );
};

export default SidebarFunction;
