"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { IoCloseOutline } from "react-icons/io5";
import { GoGift } from "react-icons/go";
import { motion, AnimatePresence } from "framer-motion";
import ModalContent from "@/Components/LegacyHome/Components/SearchModal/ModalContent";
import SwiperSliderHome from "@/Components/LegacyHome/Components/ReuseableComponent/Swiper/HomeSlider";
import { SwiperSlide } from "swiper/react";
import PreFetchLink from "@/Components/LegacyHome/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { lockScroll, unlockScroll } from "@/Components/LegacyHome/utils/scrollLock";

const MicIcon = ({ size = 22, isListening }) => (
  <>
    <style>{`
      @keyframes slowBlink {
        0% { color: #1D9E75;  }
        50% { color: #f97316;  }
        100% { color: #1D9E75;  }
      }
      .mic-listening {
        animation: slowBlink 2s infinite ease-in-out;
      }
    `}</style>
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={isListening ? "currentColor" : "#9ca3af"}
      className={isListening ? "mic-listening" : ""}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  </>
);

const Banner = ({ image, title, from, slidersData }) => {
  const heroImage = slidersData?.sliders || [];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const isVideo = (src) => /\.(webm|mp4|ogg)$/i.test(src || "");

  const modalRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const micRef = useRef(null);
  const clearBtnRef = useRef(null); // NEW

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchResults([]);
      return;
    }
    const id = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/search-products?query=${encodeURIComponent(trimmed)}`,
          { cache: "no-store" },
        );
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setSearchResults(
          data?.data || data?.products || (Array.isArray(data) ? data : []),
        );
      } catch (err) {
        console.error("Search error:", err);
        setSearchResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 400);
    return () => clearTimeout(id);
  }, [searchQuery]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleOutside = (e) => {
      if (micRef.current?.contains(e.target)) return;
      if (clearBtnRef.current?.contains(e.target)) return;
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target) &&
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setIsModalOpen(false);
      }
    };

    lockScroll();
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      unlockScroll();
    };
  }, [isModalOpen]);

  const handleMicClick = (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = ({ results }) => {
      const transcript = results[0][0].transcript;
      setSearchQuery(transcript);
      setIsModalOpen(true);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.start();
    recognitionRef.current = recognition;
  };

  const MicButton = ({ className }) => (
    <button
      ref={micRef}
      onClick={handleMicClick}
      className={`${className} cursor-pointer active:scale-95 transition-transform`}
      style={{ pointerEvents: "auto" }}
      aria-label={isListening ? "Stop voice input" : "Start voice input"}
      title={isListening ? "Stop voice input" : "Start voice input"}
    >
      <MicIcon size={22} isListening={isListening} />
    </button>
  );

  return (
    <div className="relative">
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 pointer-events-auto"
          />
        )}
      </AnimatePresence>

      <div className={`lg:absolute top-0 right-0 left-0 z-[999]`}>
        <div className="flex justify-between mb-3 lg:mb-0 gap-2 lg:relative lg:px-0 ">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative lg:flex lg:justify-center w-full items-stretch lg:bg-[url('/search-bar-bg.svg')] bg-no-repeat bg-position-[center_top] lg:h-8 xl:h-10 2xl:h-12 lg:bg-[length:50%_auto]  z-[999] relative"
          >
            {/* Mobile Mic */}
            <MicButton className="absolute left-3 top-1/2 -translate-y-1/2 z-[200] flex items-center justify-center w-7 h-7 lg:hidden" />

            <div className="relative w-full lg:w-[48%] h-full">
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsModalOpen(true)}
                // className="bg-dark lg:bg-transparent h-full rounded-xl pl-12 lg:pl-7 xl:pl-10 pr-10 lg:pr-22 text-base lg:text-sm xl:text-base py-2 w-full transition-all duration-200 outline-transparent focus:outline-secondary focus:outline-1 lg:focus:outline-none relative z-[111]"
                className={`${isModalOpen ? "bg-white" : "bg-dark"} lg:bg-transparent h-full rounded-xl pl-12 lg:pl-7 xl:pl-10 pr-10 lg:pr-22 text-base lg:text-sm xl:text-base py-2 w-full transition-all duration-200 outline-transparent focus:outline-secondary focus:outline-1 lg:focus:outline-none relative z-[111]`}
                placeholder={
                  isListening ? "Listening..." : "Search for products..."
                }
              />

              {/* Clear Button */}
              {searchQuery && (
                <button
                  ref={clearBtnRef} // NEW
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchQuery("");
                    inputRef.current?.focus();
                  }}
                  className="absolute right-1 lg:right-24 top-1/2 -translate-y-1/2 z-[131] p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <IoCloseOutline size={20} />
                </button>
              )}
            </div>

            {/* Desktop Mic */}
            <MicButton className="hidden lg:flex absolute top-1/2 -translate-y-1/2 ml-[41%] items-center justify-center z-[200]" />
          </div>

          {isModalOpen ? (
            <button
              onClick={() => {
                setSearchQuery("");
                setIsModalOpen(true);
              }}
              className="bg-red-500 text-white rounded-xl flex justify-center items-center aspect-square p-2.5 lg:hidden relative z-[111]"
            >
              <IoCloseOutline className="text-2xl" />
            </button>
          ) : (
            <PreFetchLink
              href="/shop/offer"
              className="bg-primary text-white rounded-xl flex justify-center items-center aspect-square p-2.5 lg:hidden relative z-[111]"
            >
              <GoGift className="text-2xl" />
            </PreFetchLink>
          )}
        </div>
      </div>

      {/* Modal - Outside search bar div to avoid stacking context issues */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed lg:absolute top-0 left-0 right-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 w-screen lg:w-[80%] h-screen lg:h-[calc(94vh-40px)] bg-dark lg:shadow-2xl lg:rounded-[50px] z-50 overflow-hidden flex flex-col"
          >
            <div className="flex-1 overflow-y-auto overflow-x-hidden bg-dark mt-17 lg:mt-17 mb-[140px] lg:mb-6 ">
              <div className="px-4 lg:px-6">
                <ModalContent
                  searchQuery={searchQuery}
                  searchResults={searchResults}
                  isLoading={isLoading}
                  setIsModalOpen={setIsModalOpen}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {from === "home" ? (
        <SwiperSliderHome>
          {heroImage?.map((hero, index) => (
            <SwiperSlide key={hero.id}>
              <PreFetchLink
                href={hero?.url}
                className="block w-full h-[150px] md:h-[300px] xl:h-[520px] rounded-2xl lg:rounded-[40px] overflow-hidden [-webkit-mask-image:-webkit-radial-gradient(white,black)]"
              >
                {isVideo(hero?.image) ? (
                  <video
                    src={hero.image}
                    className="w-full h-full object-cover rounded-2xl lg:rounded-[40px]"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload={index === 0 ? "auto" : "metadata"}
                  />
                ) : (
                  <Image
                    src={hero?.image || "/placeholder.jpg"}
                    alt={hero?.heading || "banner image"}
                    className="w-full h-full object-cover rounded-2xl lg:rounded-[40px]"
                    height={3000}
                    width={4000}
                    sizes="100vw"
                    priority={index === 0}
                  />
                )}
                {/* <Image
                  src={hero?.image || "/placeholder.jpg"}
                  alt={hero?.heading || "banner image"}
                  className="w-full h-full object-cover rounded-2xl lg:rounded-[40px]"
                  height={3000}
                  width={4000}
                  sizes="100vw"
                  priority={index === 0}
                /> */}
              </PreFetchLink>
            </SwiperSlide>
          ))}
        </SwiperSliderHome>
      ) : (
        <div className="relative">
          <div className="h-37.5 md:h-40 xl:h-65 rounded-2xl lg:rounded-[40px] overflow-hidden">
            <Image
              src={
                from === "home"
                  ? heroImage[0]?.image
                  : image || "/placeholder.jpg"
              }
              alt={title}
              className="w-full h-full object-cover rounded-2xl lg:rounded-[40px] "
              height={3000}
              width={4000}
              sizes="100vw"
              priority
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Banner;
