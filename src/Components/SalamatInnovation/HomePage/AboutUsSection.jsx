"use client";

import { motion } from "framer-motion";

export default function AboutUsSection() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-white to-gray-50/50 py-10 lg:py-15 overflow-hidden border-b border-gray-100">
      <div className="w-full relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <div className="inline-flex items-center gap-2 mb-4 lg:mb-8 w-fit px-4 py-2 bg-gradient-to-r from-[#fe762d]/10 to-[#18ac8f]/10 rounded-full border border-[#fe762d]/20">
              <span className="w-2 h-2 rounded-full bg-[#fe762d]" />
              <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#fe762d] uppercase">
                Our Foundation
              </span>
            </div>

            <h2 className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8">
              Powering Global{" "}
              <span className="block mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18AC8F] via-[#6baa0b] to-[#fe762d]">
                Electronics Distribution
              </span>
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed mb-4 lg:mb-6 font-medium">
              Salamat Innovation stands as a premier electronics distribution
              powerhouse, architecting supply chain solutions for the modern
              market. As the parent company of <strong>Tekzo</strong>, we
              deliver operational excellence through strategic sourcing, quality
              assurance, and market-leading partnerships.
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed mb-6 lg:mb-8 font-medium">
              Our mission bridges cutting-edge global technology standards with
              local market demands, ensuring every product meets the highest
              quality benchmarks and reaches customers with reliability.
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap gap-2 lg:gap-3">
              <div className="inline-flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 bg-[#18ac8f]/10 border border-[#18ac8f]/30 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-[#18ac8f]" />
                <span className="text-[10px] lg:text-sm font-semibold text-[#18ac8f]">
                  Quality Assured
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 bg-[#fe762d]/10 border border-[#fe762d]/30 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-[#fe762d]" />
                <span className="text-[10px] lg:text-sm font-semibold text-[#fe762d]">
                  Market Leader
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 bg-[#6baa0b]/10 border border-[#6baa0b]/30 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-[#6baa0b]" />
                <span className="text-[10px] lg:text-sm font-semibold text-[#6baa0b]">
                  Globally Connected
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Stats Grid - Enhanced */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 gap-3 lg:gap-6"
          >
            <motion.div
              whileHover={{
                y: -8,
                shadow: "0 30px 60px rgba(254, 118, 45, 0.2)",
              }}
              className="group p-4 lg:p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-[#fe762d]/50 shadow-lg transition-all duration-300"
            >
              <div className="mb-3 lg:mb-4">
                <span className="inline-block text-[10px] lg:text-sm font-bold text-gray-400 uppercase tracking-widest mb-1 lg:mb-2">
                  Ecosystem
                </span>
                <h4 className="text-xl sm:text-3xl lg:text-4xl font-black bg-clip-text text-transparent bg-linear-to-r from-[#fe762d] to-[#f85d0f]">
                  Tekzo
                </h4>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-gray-700 font-semibold leading-relaxed">
                Leading technology retail & service provider across the region
              </p>
            </motion.div>

            <motion.div
              whileHover={{
                y: -8,
                shadow: "0 30px 60px rgba(24, 172, 143, 0.2)",
              }}
              className="group p-4 lg:p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-[#18ac8f]/50 shadow-lg transition-all duration-300"
            >
              <div className="mb-3 lg:mb-4">
                <span className="inline-block text-[10px] lg:text-sm font-bold text-gray-400 uppercase tracking-widest mb-1 lg:mb-2">
                  Distribution
                </span>
                <h4 className="text-xl sm:text-3xl lg:text-4xl font-black bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] to-[#12836f]">
                  Global
                </h4>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-gray-700 font-semibold leading-relaxed">
                Official distributor of VOLTME, TOZO & premium brands worldwide
              </p>
            </motion.div>

            <motion.div
              whileHover={{
                y: -8,
                shadow: "0 30px 60px rgba(107, 170, 11, 0.2)",
              }}
              className="group p-4 lg:p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 hover:border-[#6baa0b]/50 shadow-lg transition-all duration-300 col-span-2"
            >
              <div className="mb-3 lg:mb-4">
                <span className="inline-block text-[10px] lg:text-sm font-bold text-gray-400 uppercase tracking-widest mb-1 lg:mb-2">
                  Our Strength
                </span>
                <h4 className="text-lg sm:text-2xl lg:text-3xl font-black text-gray-900">
                  Supply Chain Excellence
                </h4>
              </div>
              <p className="text-[10px] sm:text-xs lg:text-sm text-gray-700 font-semibold leading-relaxed">
                Vertically integrated operations ensuring reliability from
                sourcing to last-mile delivery
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
