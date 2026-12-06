"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";
import fetchAPI from "@/utils/fetchAPI";
import { useRouter } from "next/navigation";

export default function EntryPopup() {
  const CACHE_KEY = "entryPopupData";
  const LAST_PATHNAME_KEY = "lastPathname";

  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [popup, setPopup] = useState({
    data: null,
    show: false,
    visible: false,
  });

  useEffect(() => {
    setMounted(true);

    // Get current pathname
    const currentPathname =
      typeof window !== "undefined" ? window.location.pathname : "";

    // Get last pathname from sessionStorage
    const lastPathname = sessionStorage.getItem(LAST_PATHNAME_KEY);

    // Update the pathname for next check
    sessionStorage.setItem(LAST_PATHNAME_KEY, currentPathname);

    // Show popup if:
    // 1. Last pathname is null (first visit) OR
    // 2. Last pathname is different (page was reloaded while on same route, or navigated away and back)
    // 3. Don't show if it's just a route navigation within the same session
    const isPageReload = lastPathname === currentPathname;
    const isFirstVisit = lastPathname === null;

    if (!isFirstVisit && !isPageReload) {
      // This is a route change within the session, don't show popup
      return;
    }

    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const data = JSON.parse(cached);
        if (data?.image) {
          setPopup({ data, show: true, visible: true });
          return;
        }
      }
    } catch {}

    fetchAPI("/popup-dialogs")
      .then((res) => {
        const data = res?.data;
        if (data?.image) {
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(data));
          } catch {}
          setPopup({ data, show: true, visible: true });
        } else {
          try {
            localStorage.removeItem(CACHE_KEY);
          } catch {}
          setPopup((prev) => ({ ...prev, visible: false }));
          setTimeout(() => setPopup((prev) => ({ ...prev, show: false })), 300);
        }
      })
      .catch(() => {});
  }, []);

  const handleClose = () => {
    setPopup((prev) => ({ ...prev, visible: false }));
    setTimeout(() => setPopup((prev) => ({ ...prev, show: false })), 300);
  };

  // Don't render until client is mounted to prevent hydration mismatch
  if (!mounted || !popup.show) return null;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-1000 transition-opacity duration-300 ease-in-out ${
          popup.visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      />

      <div className="fixed inset-0 flex items-center justify-center z-1005 pointer-events-none">
        <div
          className={` max-w-4xl w-full mx-4 relative pointer-events-auto transition-all duration-300 ease-in-out transform ${
            popup.visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <button
            onClick={handleClose}
            className="absolute lg:-top-12 -top-11 right-0 lg:right-4 text-gray-500 hover:text-gray-700 transition-colors duration-200 bg-white rounded-full p-1 lg:p-2"
            aria-label="Close popup"
          >
            <X size={24} />
          </button>

          {/* Popup content */}
          <div className="rounded-[40px] lg:rounded-[55px] overflow-hidden shadow-2xl ">
            {/* image for lg screen */}
            <Image
              src={popup.data.image}
              alt={popup.data.name || "Popup"}
              width={1200}
              height={600}
              quality={90}
              className="w-full hidden lg:block"
            />

            {/* image for mobile screen */}
            <Image
              src={"/entry-popup/mobile-popup.webp"}
              alt={"Popup"}
              width={1200}
              height={600}
              quality={90}
              className="w-full lg:hidden"
            />
          </div>
        </div>
      </div>
    </>
  );
}
