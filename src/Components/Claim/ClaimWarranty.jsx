"use client";
import Banner from "@/Components/ReuseableComponent/Banner";
import { useState } from "react";
export default function ClaimWarranty({ seoData }) {
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your submit logic here
  };

  const handleCancel = () => {
    setPhoneNumber("");
    // Add your cancel logic here
  };

  return (
    <div className="min-h-screen ">
      <Banner
        image={seoData?.banner || "/loginPage/contact-about-bg.webp"}
        title={seoData?.title || "Claim A Warranty"}
      />

      <div className="max-w-4xl mx-auto py-10">
        {/* Header */}
        <h1 className="text-2xl md:text-4xl  text-center text-gray-800 mb-8">
          Claim Your Warranty
        </h1>

        {/* Form Container */}
        <div className="bg-gray-100 rounded-2xl p-6 md:p-12 shadow-sm">
          <form onSubmit={handleSubmit}>
            {/* Phone Number Input */}
            <div className="mb-8">
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phoneNumber"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="01234567890"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 bg-white text-gray-700 font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-orange-400 text-white font-medium rounded-lg hover:bg-primary transition-all shadow-sm"
              >
                Submit
              </button>
            </div>
          </form>
        </div>

        {/* Guidelines Button */}
        <div className="flex justify-center mt-8">
          <button className="px-8 py-3 bg-secondary text-white font-medium rounded-lg shadow-sm">
            Guidelines
          </button>
        </div>
      </div>
    </div>
  );
}
