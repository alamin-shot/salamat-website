"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const companiesData = [
  {
    name: "Tekzo",
    industry: "Flagship Consumer Electronics Brand",
    description:
      "Our flagship premium brand specializing in cutting-edge smart gadgets, audio products, and lifestyle technology engineered for the modern consumer.",
    logoText: "TEKZO",
    websiteUrl: "https://tekzo.com.bd",
    accentColor: "from-[#fe762d] to-[#f85d0f]",
    highlights: ["Smart Gadgets", "Premium Audio", "Lifestyle Tech"],
  },
  {
    name: "VOLTME",
    industry: "Authorized Distribution Partner",
    description:
      "Official exclusive distribution partner bringing world-class, multi-device GaN fast-charging ecosystems and smart power accessories to market.",
    logoText: "VOLTME",
    websiteUrl: "https://www.tekzo.com.bd/brands/voltme",
    accentColor: "from-[#18ac8f] to-[#0f8b72]",
    highlights: ["GaN Charging", "Smart Power", "Global Tech"],
  },
  {
    name: "TOZO",
    industry: "Authorized Distribution Partner",
    description:
      "Delivering premium, ergonomic wireless audio systems, smartwatches, and high-fidelity acoustic products with certified authenticity and excellence.",
    logoText: "TOZO",
    websiteUrl: "https://www.tekzo.com.bd/brands/tozo",
    accentColor: "from-gray-900 to-gray-700",
    highlights: ["Wireless Audio", "Smartwatches", "Acoustics"],
  },
];

export default function CompaniesSection() {
  const customEase = [0.16, 1, 0.3, 1];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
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
          className="flex flex-col items-start mb-16 lg:mb-20"
        >
          <motion.div
            variants={fadeUpVariants}
            className="inline-flex items-center gap-2 mb-4 lg:mb-8 px-4 py-2 bg-gradient-to-r from-[#fe762d]/10 to-[#18ac8f]/10 rounded-full border border-[#fe762d]/20"
          >
            <span className="w-2 h-2 rounded-full bg-[#fe762d]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest text-[#fe762d] uppercase">
              Corporate Portfolio
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="text-2xl sm:text-5xl md:text-6xl lg:text-6xl font-black text-gray-900 tracking-tight leading-tight mb-4 lg:mb-8"
          >
            Our Business{" "}
            <span className="block mt-2 bg-clip-text text-transparent bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#fe762d]">
              Ecosystem
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl leading-relaxed font-medium"
          >
            Salamat Innovation operates a diversified portfolio combining native
            brand innovation with strategic global partnerships.
          </motion.p>
        </motion.div>

        {/* Companies Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8"
        >
          {companiesData.map((company, index) => (
            <motion.div
              key={company.name}
              variants={fadeUpVariants}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col justify-between bg-white border-2 border-gray-200 hover:border-[#18ac8f]/50 p-4 lg:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Gradient Background Accent - Hidden by default, visible on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#18ac8f]/5 to-[#fe762d]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Content Wrapper */}
              <div className="relative z-10">
                {/* Brand Logo */}
                <div className="h-12 lg:h-16 flex items-center justify-start mb-4 lg:mb-8">
                  <div
                    className={`text-lg lg:text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-r ${company.accentColor} group-hover:scale-110 transition-transform duration-300 origin-left`}
                  >
                    {company.logoText}
                  </div>
                </div>

                {/* Category Badge */}
                <span className="inline-block text-[10px] lg:text-xs font-bold uppercase tracking-widest px-2 lg:px-3 py-1 lg:py-1.5 rounded-lg bg-gray-100 text-gray-600 border border-gray-200 mb-3 lg:mb-4 group-hover:bg-[#18ac8f]/10 group-hover:text-[#18ac8f] group-hover:border-[#18ac8f]/30 transition-all duration-300">
                  {company.industry}
                </span>

                {/* Company Name */}
                <h3 className="text-lg lg:text-2xl font-bold text-gray-900 tracking-tight mb-3 lg:mb-4">
                  {company.name}
                </h3>

                {/* Description */}
                <p className="text-[10px] sm:text-xs lg:text-sm text-gray-600 leading-relaxed font-medium mb-4 lg:mb-8">
                  {company.description}
                </p>

                {/* Highlight Tags */}
                <div className="flex flex-wrap gap-1.5 lg:gap-2 mb-6 lg:mb-8">
                  {company.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="text-[9px] lg:text-xs font-semibold px-2 lg:px-3 py-1 lg:py-1.5 bg-gradient-to-r from-[#18ac8f]/10 to-[#fe762d]/10 border border-[#18ac8f]/20 rounded-full text-gray-700 group-hover:border-[#18ac8f]/40 transition-all duration-300"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Link */}
              <a
                href={company?.websiteUrl}
                target="blank"
                className="relative z-10 pt-4 lg:pt-6 border-t-2 border-gray-200 group-hover:border-[#18ac8f]/30 w-full flex items-center gap-1"
              >
                <span className="text-[9px] lg:text-xs font-bold text-gray-500 group-hover:text-[#18ac8f] transition-colors duration-300 uppercase tracking-widest">
                  Learn More
                </span>
                <ArrowRight
                  size={14}
                  className="text-gray-500 group-hover:text-[#18ac8f] transition-all duration-300 group-hover:translate-x-1.5"
                />
              </a>

              {/* Bottom Accent Line */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r ${company.accentColor} scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section - Why Partner with Us */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 lg:mt-20 pt-12 lg:pt-20 border-t-2 border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8">
            {[
              {
                title: "Vertical Integration",
                description:
                  "Control over supply chain from sourcing to last-mile delivery",
              },
              {
                title: "Market Expertise",
                description:
                  "Deep understanding of local market dynamics and consumer needs",
              },
              {
                title: "Global Standards",
                description:
                  "International quality benchmarks with local market relevance",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="p-3 lg:p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-[#18ac8f]/50 transition-all duration-300"
              >
                <h4 className="font-bold text-gray-900 mb-1 lg:mb-2 text-sm lg:text-base">
                  {item.title}
                </h4>
                <p className="text-xs lg:text-sm text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
