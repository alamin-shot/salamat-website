"use client";

import Lottie from "lottie-react";
import waveAnimation from "../../assets/lottie/water-wave.json";
import robotAssistant from "../../assets/lottie/robot-assistant.json";
import FooterBottom from "./FooterBottom";

const Footer = ({ children, companySetting }) => {
  return (
    <footer className="relative p-3 md:px-5 lg:px-7 xl:px-10 pb-[84px] my-mt">
      <div className="relative overflow-hidden rounded-3xl bg-dark z-0">
        {/* Background Animations Layer */}
        <div className="absolute inset-0 pointer-events-none -z-10">
          {/* water wave animation */}
          <div className="absolute -bottom-2 w-full left-0 hidden md:block">
            <Lottie
              animationData={waveAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-full opacity-40"
            />
          </div>
          {/* robot animation */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center">
            <Lottie
              animationData={robotAssistant}
              loop={true}
              autoplay={true}
              className="w-[320px] h-auto opacity-70 lg:mr-45"
            />
          </div>
        </div>

        {/* Footer Content Layer */}
        <div className="relative z-10 w-full py-14 px-6 md:px-12 rounded-3xl lg:rounded-[40px]">
          {children}
        </div>
      </div>
      <FooterBottom companySetting={companySetting} />
    </footer>
  );
};

export default Footer;
