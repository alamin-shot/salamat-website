import React, { useEffect, useState } from "react";
import Items from "../ReuseableDesign/Items";
import Link from "next/link";
import Image from "next/image";
import axios from "axios";
import AllPage from "../NavFunction/AllPage";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

const SidebarItems = ({ title, setIsSidebarOpen, categories, brands }) => {
  const [category, setCategory] = useState([]);

  useEffect(() => {
    axios.get("/category/category.json").then((res) => {
      setCategory(res.data);
    });
  }, []);

  const companyProfile = [
    {
      name: "About Us",
      image: "/logo/about-us-logo.svg",
      link: "/about-us",
    },
    {
      name: "Contact Us",
      image: "/logo/contact-logo.svg",
      link: "/contact-us",
    },
  ];
  const partners = [
    {
      name: "B2B",
      image: "/icons/partners/b2b-base.svg",
      link: "/partners/b2b-register",
    },
    {
      name: "Dealership",
      image: "/icons/partners/dealer-base.svg",
      link: "/partners/become-a-dealer",
    },
    {
      name: "Retailer",
      image: "/icons/partners/retailer-base.svg",
      link: "/partners/retailer",
    },
    {
      name: "Franchise",
      image: "/icons/partners/franchise-base.svg",
      link: "/partners/franchise",
    },
    {
      name: "Corporate Order",
      image: "/icons/partners/retailer-base.svg",
      link: "/partners/corporate",
    },
  ];

  return (
    <div className="contents">
      <div className="">
        <div className="grid grid-cols-3 gap-y-6">
          {/* categories */}
          {title === "categories" &&
            categories?.map((item) => (
              <div key={item?.id} className="flex-center z-1000">
                <Items
                  link={`/categories/${item?.slug?.toLowerCase()}`}
                  image={item?.logo}
                  name={item?.name}
                  setIsSidebarOpen={setIsSidebarOpen}
                ></Items>
              </div>
            ))}
          {title === "categories" && (
            <div className="col-span-3 ">
              <AllPage
                link={"/categories"}
                title={"All Categories"}
                setIsSidebarOpen={setIsSidebarOpen}
              ></AllPage>
            </div>
          )}

          {/* company profile */}
          {title === "company profile" &&
            companyProfile?.map((item, index) => (
              <div key={index} className="flex-center">
                <Items
                  link={item.link}
                  image={item?.image}
                  name={item?.name}
                  setIsSidebarOpen={setIsSidebarOpen}
                ></Items>
              </div>
            ))}
        </div>
      </div>
      {/* Brands*/}
      <div className="grid grid-cols-3 gap-y-7 justify-items-center">
        {title === "brand" &&
          brands?.map((item) => (
            <div key={item?.id}>
              <PreFetchLink
                href={`/brands/${item?.slug?.toLowerCase()}` || "/"}
                onClick={() => setIsSidebarOpen(false)}
                className="inline-block flex-center "
              >
                <div className="w-18 h-18  rounded-2xl flex flex-col items-center justify-center gap-1.5 md:gap-3 group">
                  <Image
                    src={item?.primary_logo}
                    alt={item?.name}
                    width={120}
                    height={120}
                    className="group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </PreFetchLink>
            </div>
          ))}
        {title === "brand" && (
          <div className="col-span-3 ">
            <AllPage
              link={"/brands"}
              title={"All Brands"}
              setIsSidebarOpen={setIsSidebarOpen}
            ></AllPage>
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarItems;
