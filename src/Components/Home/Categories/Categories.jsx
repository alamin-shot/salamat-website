"use client";

import Link from "next/link";
import Title from "../../ReuseableComponent/Title";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import Image from "next/image";
import TitleHeading from "../../ReuseableComponent/TitleHeading";
import Section from "../../ReuseableComponent/Section";
import { SwiperSlide } from "swiper/react";
import SwiperSlider3 from "@/Components/ReuseableComponent/Swiper/SwiperSlider3";
import Category from "./Category";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

const Categories = ({ slidersData, categoriesData }) => {
  const bannerImage = slidersData.banners;

  return (
    <div className="mt-2">
      <Section>
        <TitleHeading>
          <Title>
            <span className="hidden md:inline-block">Shop By Popular</span>{" "}
            Categories
          </Title>

          <div className="gradient rounded-full p-[1] md:p-0.5 group">
            <PreFetchLink
              href={"/categories"}
              className="text-sm rounded-full  py-1 md:py-2  px-2 md:px-4 bg-white flex gap-2 items-center group-hover:text-secondary duration-200"
            >
              See All{" "}
              <MdOutlineKeyboardArrowRight className=" bg-black text-white text-lg rounded-full group-hover:bg-secondary duration-200" />{" "}
            </PreFetchLink>
          </div>
        </TitleHeading>

        {/* display category card */}
        <Category categoriesData={categoriesData}></Category>

        <div className="overflow-clip">
          <SwiperSlider3>
            {bannerImage.map((card) => (
              <SwiperSlide key={card.id}>
                <PreFetchLink href={card.url || "/"} className="w-full ">
                  <Image
                    src={card?.image || "/placeholder.jpg"}
                    alt={card?.heading || "banner image"}
                    className="w-full rounded-2xl lg:rounded-[40px] "
                    width={4000}
                    height={3000}
                  ></Image>
                </PreFetchLink>
              </SwiperSlide>
            ))}
          </SwiperSlider3>
        </div>
      </Section>
    </div>
  );
};

export default Categories;
