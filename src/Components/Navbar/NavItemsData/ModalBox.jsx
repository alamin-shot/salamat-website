"use client";

import Link from "next/link";
import Image from "next/image";
import ItemMerge from "./ItemMerge";

const ModalBox = ({ title, categories, brands, setIsHovered }) => {
  const companyProfile = [
    { name: "About Us", image: "/logo/about-us-logo.svg", link: "/about-us" },
    { name: "Contact Us", image: "/logo/contact-logo.svg", link: "/contact-us" },
  ];

  const partners = [
    { name: "B2B", image: "/icons/partners/b2b-base.svg", link: "/partners/b2b-register" },
    { name: "Dealership", image: "/icons/partners/dealer-base.svg", link: "/partners/become-a-dealer" },
    { name: "Retailer", image: "/icons/partners/retailer-base.svg", link: "/partners/retailer" },
    { name: "Franchise", image: "/icons/partners/franchise-base.svg", link: "/partners/franchise" },
    { name: "Corporate Order", image: "/icons/partners/retailer-base.svg", link: "/partners/corporate" },
  ];

  return (
    <div>
      <div className="grid grid-cols-3 lg:grid-cols-6 xl:grid-cols-7 gap-y-12 pb-10">
        {/* Categories */}
        {title === "categories" &&
          categories?.map((item) => (
            <div key={item.id} className="" onClick={() => setIsHovered(false)}>
              {/* <ItemMergeCategory item={item}></ItemMergeCategory> */}
              <ItemMerge item={item} name={"categories"}></ItemMerge>
            </div>
          ))}

        {/* Company Profile */}
        {title === "company profile" &&
          companyProfile.map((item, index) => (
            <Link prefetch={false} key={index} href={item.link} className="flex flex-col items-center group" onClick={() => setIsHovered(false)}>
              <Image src={item.image} alt={item.name} width={80} height={80} className="w-15 h-15 group-hover:scale-105 transition-transform duration-200" />
              <span className="mt-2 text-sm group-hover:scale-105 transition-transform duration-200">{item.name}</span>
            </Link>
          ))}
      </div>

      {/* Brands */}
      <div className="grid grid-cols-6 ">
        {title === "brand" &&
          brands?.map((item) => (
            <div key={item.id} onClick={() => setIsHovered(false)}>
              <ItemMerge item={item} name={"brand"}></ItemMerge>
            </div>
          ))}
        {title === "partners" &&
          partners.map((item, index) => (
            <Link prefetch={false} key={index} href={item.link} className="flex flex-col items-center group" onClick={() => setIsHovered(false)}>
              <Image src={item.image} alt={item.name} width={80} height={80} className="w-15 h-15 group-hover:scale-105 transition-transform duration-200" />
              <span className="mt-2 text-sm group-hover:scale-105 transition-transform duration-200">{item.name}</span>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default ModalBox;
