"use client";

import { motion } from "framer-motion";

const impactData = [
  {
    number: "100+",
    label: "Global Brands",
    description:
      "Authorized channels bringing tier-1 technology partners globally.",
    accentColor: "from-[#fe762d] to-[#f85d0f]",
    borderColor: "hover:border-[#fe762d]/50",
    glowColor: "from-[#fe762d]/15 to-transparent",
  },
  {
    number: "500k+",
    label: "Units Distributed",
    description:
      "Genuine smart gadgets and premium ecosystem devices delivered.",
    accentColor: "from-[#18ac8f] to-[#0f8b72]",
    borderColor: "hover:border-[#18ac8f]/50",
    glowColor: "from-[#18ac8f]/15 to-transparent",
  },
  {
    number: "1,200+",
    label: "Retail Partners",
    description:
      "Omnichannel networks spanning retail, e-commerce, and corporate.",
    accentColor: "from-[#6baa0b] to-[#558807]",
    borderColor: "hover:border-[#6baa0b]/50",
    glowColor: "from-[#6baa0b]/15 to-transparent",
  },
  {
    number: "300%",
    label: "Growth Trajectory",
    description:
      "Rapid market expansion through enterprise operations excellence.",
    accentColor: "from-blue-600 to-blue-700",
    borderColor: "hover:border-blue-500/50",
    glowColor: "from-blue-500/15 to-transparent",
  },
];

export default function OurImpactSection() {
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
      {/* Minimalist Grid Background Pattern */}
      {/* <div className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-r from-gray-300 to-transparent bg-[size:32px_32px]" />
      </div> */}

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
            className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#18ac8f]/10 to-[#fe762d]/10 rounded-full border border-[#18ac8f]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#18ac8f]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#18ac8f] uppercase">
              Market Impact
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8"
          >
            Our Global{" "}
            <span className="block mt-3 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d] pb-2">
              Impact
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            Quantifiable metrics defining our market presence, operational
            scale, and sustainable ecosystem expansion across global markets.
          </motion.p>
        </motion.div>

        {/* Impact Statistics Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {impactData.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariants}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col items-start bg-white border-2 border-gray-200 p-4 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden ${stat.borderColor}`}
            >
              {/* Gradient Glow Background */}
              <div
                className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${stat.glowColor}`}
              />

              {/* Number */}
              <div
                className={`relative z-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight bg-linear-to-r text-transparent bg-clip-text mb-2 lg:mb-4 transition-transform duration-300 group-hover:scale-110 origin-left ${stat.accentColor}`}
              >
                {stat.number}
              </div>

              {/* Label */}
              <h3 className="relative z-10 text-base lg:text-lg font-bold text-gray-900 tracking-tight mb-2 lg:mb-3">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-xs lg:text-sm text-gray-600 leading-relaxed font-medium">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
