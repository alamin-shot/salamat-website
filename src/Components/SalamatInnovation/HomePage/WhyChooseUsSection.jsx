"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Network, Zap, Headset } from "lucide-react";

const featuresData = [
  {
    title: "100% Certified Authenticity",
    description:
      "We source directly from tier-1 international brands, guaranteeing genuine consumer electronics with intact global warranties.",
    icon: ShieldCheck,
    baseBg: "bg-[#fe762d]/10 border-[#fe762d]/20",
    iconColor: "text-[#fe762d]",
    hoverClasses:
      "hover:border-[#fe762d]/60 group-hover:bg-gradient-to-br group-hover:from-[#fe762d] group-hover:to-[#f85d0f]",
    glowColor: "from-[#fe762d]/20 to-transparent",
  },
  {
    title: "Massive Retail Network",
    description:
      "Our comprehensive infrastructure bridges digital e-commerce with deep physical retail footprints for maximum reach.",
    icon: Network,
    baseBg: "bg-[#18ac8f]/10 border-[#18ac8f]/20",
    iconColor: "text-[#18ac8f]",
    hoverClasses:
      "hover:border-[#18ac8f]/60 group-hover:bg-gradient-to-br group-hover:from-[#18ac8f] group-hover:to-[#0f8b72]",
    glowColor: "from-[#18ac8f]/20 to-transparent",
  },
  {
    title: "High-Velocity Logistics",
    description:
      "Smart automated warehousing, secure bulk shipping, and real-time inventory management for seamless operations.",
    icon: Zap,
    baseBg: "bg-[#6baa0b]/10 border-[#6baa0b]/20",
    iconColor: "text-[#6baa0b]",
    hoverClasses:
      "hover:border-[#6baa0b]/60 group-hover:bg-gradient-to-br group-hover:from-[#6baa0b] group-hover:to-[#558807]",
    glowColor: "from-[#6baa0b]/20 to-transparent",
  },
  {
    title: "24/7 Enterprise Support",
    description:
      "Localized corporate structure providing rapid claims management, tech diagnostics, and proactive merchant assistance.",
    icon: Headset,
    baseBg: "bg-blue-100/70 border-blue-500/20",
    iconColor: "text-blue-600",
    hoverClasses:
      "hover:border-blue-500/60 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-blue-700",
    glowColor: "from-blue-500/20 to-transparent",
  },
];

export default function WhyChooseUsSection() {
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
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-white to-gray-50/30 py-10 lg:py-15">
      {/* Main Content Container */}
      <div className="w-full relative">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col items-start mb-8 lg:mb-12"
        >
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#fe762d]/10 to-[#18ac8f]/10 rounded-full border border-[#fe762d]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#fe762d]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#fe762d] uppercase">
              Value Proposition
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8"
          >
            Why{" "}
            <span className="block mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d] pb-2">
              Choose Us
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            We set the absolute industry standard in electronics distribution
            through uncompromised quality controls and strategic supply
            optimization.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {featuresData.map((feature, index) => {
            const IconComponent = feature.icon;

            return (
              <motion.div
                key={feature.title}
                variants={fadeUpVariants}
                whileHover={{ y: -8 }}
                className={`group relative flex flex-col items-start bg-white border-2 p-4 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${feature.baseBg} ${feature.hoverClasses}`}
              >
                {/* Gradient Glow Background */}
                <div
                  className={`absolute top-0 right-0 w-40 h-40 rounded-bl-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${feature.glowColor}`}
                />

                {/* Icon Container */}
                <div
                  className={`relative z-10 p-3 lg:p-4 rounded-xl transition-all duration-300 mb-4 lg:mb-6 ${feature.baseBg}`}
                >
                  <IconComponent
                    size={24}
                    strokeWidth={1.5}
                    className="lg:w-7 lg:h-7"
                  />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-base lg:text-lg font-bold text-gray-900 tracking-tight mb-3 lg:mb-4 leading-snug">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative z-10 text-sm text-gray-600 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
