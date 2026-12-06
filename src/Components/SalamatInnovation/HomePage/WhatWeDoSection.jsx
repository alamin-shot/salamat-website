"use client";

import { motion } from "framer-motion";
import { Globe, Truck, Layers, Zap } from "lucide-react";

const servicesData = [
  {
    title: "Global Brand Sourcing",
    description:
      "Identifying and bringing international tier-1 tech brands like VOLTME and TOZO to the local market, ensuring absolute product authenticity and warranty compliance.",
    icon: Globe,
    baseBg: "bg-[#fe762d]/10 border-[#fe762d]/20",
    iconColor: "text-[#fe762d]",
    hoverClasses:
      "hover:border-[#fe762d]/60 group-hover:bg-gradient-to-br group-hover:from-[#fe762d] group-hover:to-[#f85d0f]",
    glowColor: "from-[#fe762d]/20 to-transparent",
  },
  {
    title: "Enterprise Logistics",
    description:
      "Managing secure warehousing, optimized bulk transportation, and automated inventory systems for reliable Salamat infrastructure.",
    icon: Truck,
    baseBg: "bg-[#18ac8f]/10 border-[#18ac8f]/20",
    iconColor: "text-[#18ac8f]",
    hoverClasses:
      "hover:border-[#18ac8f]/60 group-hover:bg-gradient-to-br group-hover:from-[#18ac8f] group-hover:to-[#0f8b72]",
    glowColor: "from-[#18ac8f]/20 to-transparent",
  },
  {
    title: "Omnichannel Distribution",
    description:
      "Deploying high-performance sales channels across retail networks, e-commerce platforms, and corporate clients to maximize brand reach.",
    icon: Layers,
    baseBg: "bg-[#6baa0b]/10 border-[#6baa0b]/20",
    iconColor: "text-[#6baa0b]",
    hoverClasses:
      "hover:border-[#6baa0b]/60 group-hover:bg-gradient-to-br group-hover:from-[#6baa0b] group-hover:to-[#558807]",
    glowColor: "from-[#6baa0b]/20 to-transparent",
  },
  {
    title: "Quality & Compliance",
    description:
      "Rigorous quality assurance, authentic product verification, and complete warranty management for market-leading reliability standards.",
    icon: Zap,
    baseBg: "bg-blue-100/10 border-blue-500/20",
    iconColor: "text-blue-600",
    hoverClasses:
      "hover:border-blue-500/60 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-blue-700",
    glowColor: "from-blue-500/20 to-transparent",
  },
];

export default function WhatWeDoSection() {
  const customEase = [0.16, 1, 0.3, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: customEase },
    },
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white to-gray-50/50 py-10 lg:py-15">
      {/* Main Content Container */}
      <div className="w-full relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-start mb-12 lg:mb-20"
        >
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#18ac8f]/10 to-[#fe762d]/10 rounded-full border border-[#18ac8f]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#18ac8f]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#18ac8f] uppercase">
              Core Capabilities
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8"
          >
            What We{" "}
            <span className="block mt-2 lg:mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d]">
              Deliver
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            We architect end-to-end electronics distribution solutions through
            expertly managed supply chains, verified product networks, and
            robust market penetration strategies.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {servicesData.map((service, index) => {
            const IconComponent = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={fadeUpVariants}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col items-start bg-white border-2 p-4 lg:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${service.baseBg} ${service.hoverClasses}`}
              >
                {/* Dynamic Gradient Glow Background */}
                <div
                  className={`absolute top-0 right-0 w-40 h-40 rounded-bl-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${service.glowColor}`}
                />

                {/* Icon Wrapper */}
                <div
                  className={`relative z-10 p-3 lg:p-4 rounded-xl border-2 transition-all duration-300 mb-4 lg:mb-6 shadow-sm group-hover:scale-110 border-current ${service.iconColor} group-hover:bg-white group-hover:border-transparent`}
                >
                  <IconComponent size={24} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-base lg:text-lg font-bold text-gray-900 tracking-tight mb-3 lg:mb-4 leading-snug transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-xs lg:text-sm text-gray-600 leading-relaxed font-medium transition-colors duration-300">
                  {service.description}
                </p>

                {/* Arrow Icon */}
                <div className="flex items-center relative z-10 mt-auto pt-3 lg:pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-gray-900 text-xs lg:text-sm font-semibold">
                  Know More
                  <svg
                    className="w-4 lg:w-5 h-4 lg:h-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
