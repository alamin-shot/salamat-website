"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

export default function LeadershipMessageSection() {
  const customEase = [0.16, 1, 0.3, 1];

  const leaderInfo = {
    name: "Atick Hasan Sajib",
    position: "Founder & CEO",
    imagePath: "/founder.webp",
    message:
      "Our mission extends beyond moving electronics—we're building uncompromised ecosystems of absolute authenticity. By introducing top-tier international tech infrastructure directly to the local market, we empower businesses and consumers with verified products backed by bulletproof Salamat reliability.",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: customEase },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white to-gray-50/30 py-12 lg:py-20">
      {/* Main Content Container */}
      <div className="w-full relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-start mb-12 lg:mb-16"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 mb-4 lg:mb-6 px-4 py-2 bg-gradient-to-r from-[#6baa0b]/10 to-[#18ac8f]/10 rounded-full border border-[#6baa0b]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#6baa0b]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#6baa0b] uppercase">
              Corporate Vision
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4"
          >
            Leadership{" "}
            <span className="block mt-2 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d] pb-2">
              Message
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            Strategic vision from our leadership on market architecture, supply
            chain standardization, and sustainable growth trajectories.
          </motion.p>
        </motion.div>

        {/* Fixed Two-Column Layout (Changed items-center to items-start for top-line alignment) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full"
        >
          {/* Left: Image (Takes 5 columns, perfectly matches the height weight) */}
          <motion.div
            variants={itemVariants}
            className="group relative lg:col-span-5 w-full flex justify-center lg:justify-start"
          >
            {/* FIXED: Removed max-w-sm to allow full column usage, ensuring proportional layout weight */}
            <div className="group/image relative w-full aspect-4/5 rounded-3xl bg-gray-100 border border-gray-200 overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl">
              <Image
                src={leaderInfo.imagePath}
                alt={leaderInfo.name}
                fill
                className="object-cover transition-transform duration-700 group-hover/image:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 33vw"
                priority
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Premium Identity Card */}
              <motion.div
                initial={{ opacity: 0, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute bottom-4 lg:bottom-6 left-4 lg:left-6 right-4 lg:right-6 z-20 bg-white/95 backdrop-blur-xl border border-white/40 p-5 rounded-2xl shadow-xl transition-all duration-500 group-hover/image:-translate-y-1.5"
              >
                <h4 className="text-base lg:text-lg font-black text-gray-900 tracking-tight mb-0.5">
                  {leaderInfo.name}
                </h4>
                <p className="text-[10px] lg:text-xs font-bold text-[#18ac8f] tracking-widest uppercase">
                  {leaderInfo.position}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content (Takes 7 columns) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 flex flex-col items-start w-full lg:pt-2"
          >
            {/* Quote Icon */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-[#fe762d]/15 mb-4 lg:mb-6 transition-colors duration-300 hover:text-[#fe762d]/25"
            >
              <Quote
                size={48}
                strokeWidth={1}
                fill="currentColor"
                className="w-12 h-12 lg:w-16 lg:h-16"
              />
            </motion.div>

            {/* Message */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed font-medium tracking-wide italic mb-6 lg:mb-8 relative z-10">
              "{leaderInfo.message}"
            </p>

            {/* Signature Section */}
            <div className="flex flex-col items-start border-l-4 border-[#fe762d] pl-4 lg:pl-6 py-1">
              <span className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 tracking-tight">
                {leaderInfo.name}
              </span>
              <span className="text-[10px] lg:text-xs font-bold text-gray-500 tracking-widest uppercase mt-1">
                {leaderInfo.position}
              </span>
            </div>

            {/* Vision Statement */}
            <div className="mt-8 lg:mt-10 pt-6 lg:pt-8 border-t border-gray-200 w-full">
              <p className="text-[10px] lg:text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 lg:mb-3">
                Our Commitment
              </p>
              <p className="text-sm lg:text-base text-gray-700 font-medium leading-relaxed">
                Salamat Innovation remains committed to reshaping electronics
                distribution through authentic partnerships, operational
                excellence, and unwavering focus on customer value.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
