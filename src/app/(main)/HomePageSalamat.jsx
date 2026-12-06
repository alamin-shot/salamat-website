import NewsCoverage from "@/Components/Home/NewsCoverage/NewsCoverage";
import Banner from "@/Components/ReuseableComponent/Banner";
import AboutUsSection from "@/Components/SalamatInnovation/HomePage/AboutUsSection";
import CompaniesSection from "@/Components/SalamatInnovation/HomePage/CompaniesSection";
import FeaturedBrandsSection from "@/Components/SalamatInnovation/HomePage/FeaturedBrandsSection";
import HeroSection from "@/Components/SalamatInnovation/HomePage/HeroSection";
import LeadershipMessageSection from "@/Components/SalamatInnovation/HomePage/LeadershipMessageSection";
import OurImpactSection from "@/Components/SalamatInnovation/HomePage/OurImpactSection";
import WhatWeDoSection from "@/Components/SalamatInnovation/HomePage/WhatWeDoSection";
import WhyChooseUsSection from "@/Components/SalamatInnovation/HomePage/WhyChooseUsSection";
import React from "react";

export default async function HomePageSalamat({
  slidersData,
  categoriesData,
  brands,
}) {
  return (
    <div>
      <Banner
        image={"/loginPage/contact-about-bg.webp"}
        title={"Claim A Warranty"}
        from={"home"}
        slidersData={slidersData}
        categoriesData={categoriesData}
      ></Banner>
      <HeroSection></HeroSection>
      <AboutUsSection></AboutUsSection>
      <CompaniesSection></CompaniesSection>
      <WhatWeDoSection></WhatWeDoSection>
      <FeaturedBrandsSection brands={brands}></FeaturedBrandsSection>
      <WhyChooseUsSection></WhyChooseUsSection>
      <OurImpactSection></OurImpactSection>
      <LeadershipMessageSection></LeadershipMessageSection>
      <NewsCoverage slidersData={slidersData}></NewsCoverage>
    </div>
  );
}
