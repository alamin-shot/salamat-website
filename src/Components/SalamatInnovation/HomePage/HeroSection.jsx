"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  const customEase = [0.16, 1, 0.3, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: customEase },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white to-gray-50/30 py-10 lg:py-15 flex items-center min-h-screen lg:min-h-auto">
      {/* Main Content Container */}
      <div className="w-full relative ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE: Core Enterprise Proposition */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Premium Micro-Badge */}
            <motion.div
              variants={fadeUpVariants}
              className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#18ac8f]/10 to-[#fe762d]/10 rounded-full border border-[#18ac8f]/20"
            >
              <span className="w-2 h-2 rounded-full bg-[#18ac8f]" />
              <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#18ac8f] uppercase">
                Electronics Distribution Excellence
              </span>
            </motion.div>

            {/* Premium Headline with Enhanced Gradient */}
            <motion.h1
              variants={fadeUpVariants}
              className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.1] mb-4 lg:mb-8"
            >
              Architecting the Future of{" "}
              <span className="block mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d] pb-2">
                Salamat Innovation
              </span>
            </motion.h1>

            {/* Refined Value Proposition */}
            <motion.p
              variants={fadeUpVariants}
              className="text-base sm:text-lg text-gray-600 mb-12 leading-relaxed max-w-2xl font-medium"
            >
              As a premier electronics distribution house and parent company of{" "}
              <strong>Tekzo</strong>, Salamat Innovation bridges cutting-edge
              global technology with strategic local market integration. We
              deliver uncompromising Salamat reliability with authentic
              distribution infrastructure.
            </motion.p>

            {/* Enhanced CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-aut mb-12 "
            >
              <motion.button
                whileHover={{
                  y: -4,
                  boxShadow: "0 20px 40px rgba(254, 118, 45, 0.3)",
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-10 py-4 bg-[#fe762d] text-white font-bold rounded-xl text-base tracking-wide shadow-lg transition-all duration-300 hover:bg-[#f85d0f]"
              >
                Explore Our Ecosystem
              </motion.button>

              <motion.button
                whileHover={{
                  y: -4,
                  borderColor: "#18ac8f",
                  backgroundColor: "rgba(24, 172, 143, 0.08)",
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-10 py-4 bg-white text-[#18ac8f] font-bold rounded-xl text-base tracking-wide border-2 border-[#18ac8f]/50 transition-all duration-300"
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Trust Indicators - Micro-Metrics Block */}
            <motion.div
              variants={fadeUpVariants}
              className="grid grid-cols-2 gap-6 border-t border-gray-200 pt-10 w-full"
            >
              <div className="flex flex-col">
                <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Official Distribution
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-800">
                  VOLTME & TOZO Partner
                </p>
              </div>
              <div className="flex flex-col">
                <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Market Leader
                </p>
                <p className="text-xs md:text-sm font-semibold text-gray-800">
                  Parent of Tekzo Ecosystem
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Premium Visual Frame */}
          <div className="lg:col-span-5 w-full relative flex justify-center lg:justify-end">
            {/* Decorative Background Elements */}
            <div className="absolute -inset-6 rounded-3xl border-2 border-dashed border-gray-200/50 opacity-40" />

            <motion.div
              className="relative w-full aspect-4/5 lg:aspect-auto lg:h-[560px] xl:h-[620px] rounded-3xl overflow-hidden bg-gray-100 border-2 border-gray-200 group"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: customEase, delay: 0.4 }}
            >
              {/* Premium Floating Status Card */}
              <div className="absolute bottom-4 lg:bottom-6 left-4 lg:left-6 right-4 lg:right-6 z-20 backdrop-blur-xl bg-white/95 border-2 border-white/50 p-5 rounded-2xl shadow-2xl transition-all duration-500 group-hover:translate-y-[-6px] group-hover:shadow-3xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">
                      Global Distribution Network
                    </p>
                    <p className="text-[10px] md:text-sm font-extrabold text-gray-900 mt-1.5">
                      Connected Supply Hubs
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#18ac8f] animate-pulse" />
                    <span className="text-xs font-semibold text-gray-600">
                      Active
                    </span>
                  </div>
                </div>
              </div>

              {/* Corporate Image */}
              <img
                src="/salamat-innovation/comapny-building.jpg"
                alt="Salamat Innovation Distribution Network"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
