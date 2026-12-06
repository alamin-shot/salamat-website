"use client";

import Link from "next/link";
import Lottie from "lottie-react";

export default function ClientNotFoundContent({ notFoundAnimation }) {
  return (
    <div className="flex flex-col items-center">
      {/* Lottie Animation Container */}
      <div className="w-full max-w-125">
        <Lottie animationData={notFoundAnimation} loop={true} autoplay={true} />
      </div>
      {/* Content & Action */}
      {/* <div className="flex items-center justify-center mt-6 mb-5 lg:mb-10">
        <Link
          href="/"
          className="text-center py-2 px-10 rounded-xl bg-primary hover:bg-orange-600 text-white font-semibold transition-colors "
        >
          Go Back Home
        </Link>
      </div> */}
    </div>
  );
}
