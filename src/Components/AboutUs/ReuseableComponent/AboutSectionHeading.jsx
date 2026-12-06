"use client";
import React from "react";

const AboutSectionHeading = ({ children }) => {
  return (
    <div className="mb-4 lg:mb-8">
      <h2 className="text-3xl lg:text-5xl font-bold text-gray-500 mb-4 lg:mb-8 capitalize">{children}</h2>
      <div className="w-24 lg:w-28 h-1 bg-gray-500 rounded-xs"></div>
    </div>
  );
};

export default AboutSectionHeading;
