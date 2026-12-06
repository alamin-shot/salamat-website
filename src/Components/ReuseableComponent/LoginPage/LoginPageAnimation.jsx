"use client";

import React from "react";
import loginAnimation from "../../../assets/lottie/login-animation.json";
import Lottie from "lottie-react";

const LoginPageAnimation = ({ children, title }) => {
  return (
    <div className="bg-dark rounded-3xl lg:rounded-[40px] lg:w-full px-4 pt-4 lg:pt-15 mt-6 lg:mt-0">
      {children}
      <h3 className="text-2xl lg:text-3xl text-gray-500 py-10 text-center capitalize">
        {title} Your Account
      </h3>
      <Lottie
        animationData={loginAnimation}
        loop
        autoplay
        className="w-full  opacity-50"
      />
    </div>
  );
};

export default LoginPageAnimation;
