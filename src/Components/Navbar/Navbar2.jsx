import { RxDashboard } from "react-icons/rx";
import { BsShopWindow } from "react-icons/bs";
import { BiUser } from "react-icons/bi";
import Image from "next/image";
import { MdKeyboardArrowUp } from "react-icons/md";
import { GoGift } from "react-icons/go";
import SidebarFunction from "./NavFunction/SidebarFunction";
import NavHoverEffect from "./NavFunction/NavHoverEffect";
import fetchAPI from "@/utils/fetchAPI";
import { getAuthUser } from "@/fetch-API/getAuthUser";
import { NavCountBadgesLg, NavCartBadgeSm } from "./NavCountBadges";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";

// fetch categories
async function getCat() {
  try {
    const result = await fetchAPI("/categories");
    return result?.data || [];
  } catch (err) {
    console.error("Category fetch error:", err);
    return [];
  }
}

// fetch brands
async function getBrands() {
  try {
    const result = await fetchAPI("/brands");
    return result?.data || [];
  } catch (err) {
    console.error("Brands fetch error:", err);
    return [];
  }
}

const Navbar2 = async ({ companySetting }) => {
  const categories = await getCat();
  const brands = await getBrands();
  const user = await getAuthUser();
  const isLoggedIn = !!user;
  const ecommerceType = process.env.NEXT_PUBLIC_ECOMMERCE_TYPE;

  return (
    <nav className="xl:mb-1.5 lg:mx-25 2xl:mx-30 px-3 flex justify-between items-center fixed bottom-3 left-0 right-0 z-[3000]">
      {/* Left side menu container */}
      <div className="w-full flex items-center bg-[#002620] h-[60px] lg:h-[50px] rounded-l-full rounded-tr-full lg:rounded-tr-none z-10 -mr-10 lg:-mr-0.5 ">
        <div className="w-full">
          {/* item for small screen */}
          <div className="flex w-full justify-evenly lg:hidden">
            <SidebarFunction categories={categories} brands={brands}>
              <span className="nav-item">
                <RxDashboard className="nav-icon" />
                <p>Menu</p>
              </span>
            </SidebarFunction>
            <PreFetchLink prefetch={false} href={"/shop"} className="nav-item">
              <BsShopWindow className="nav-icon" />
              <p>Shop</p>
            </PreFetchLink>
          </div>
          {/* item for lg screen */}
          <div className="hidden lg:flex justify-evenly ">
            <NavHoverEffect title={"categories"} categories={categories}>
              <PreFetchLink
                prefetch={false}
                href={"/categories"}
                className="nav-item-lg py-1"
              >
                Categories <MdKeyboardArrowUp className="text-2xl" />
              </PreFetchLink>
            </NavHoverEffect>

            <NavHoverEffect title={"brand"} brands={brands}>
              <PreFetchLink
                prefetch={false}
                href={"/brands"}
                className="nav-item-lg py-1"
              >
                Brands
                <MdKeyboardArrowUp className="text-2xl" />
              </PreFetchLink>
            </NavHoverEffect>

            {ecommerceType && ecommerceType === "salamat" && (
              <NavHoverEffect title={"partners"}>
                <PreFetchLink
                  prefetch={false}
                  href={"/partners"}
                  className="nav-item-lg py-1"
                >
                  Partners <MdKeyboardArrowUp className="text-2xl" />
                </PreFetchLink>
              </NavHoverEffect>
            )}

            <PreFetchLink
              prefetch={false}
              href={"/shop"}
              className="nav-item-lg py-1"
            >
              Shop
            </PreFetchLink>
            <PreFetchLink
              href={"/used-device"}
              className="nav-item group"
              style={{ flexDirection: "row" }}
            >
              <p className="text-sm mr-1 group-hover:text-[#ee8045] duration-300">
                Used Device
              </p>
            </PreFetchLink>
          </div>
        </div>
      </div>

      {/* FIXED MIDDLE LOGO/SVG AREA */}
      <div className="relative w-max h-[48.5px] flex items-center shrink-0 pb-1 ">
        <Image
          src="/navbar/navbar-middle.svg"
          alt="navbar middle shape svg"
          width={0}
          height={46}
          sizes="100vw"
          className="w-auto h-[64px] lg:h-[53px]"
          priority
        />
        <PreFetchLink href={"/"}>
          <Image
            src={companySetting?.company_logo}
            alt="logo"
            width={300}
            height={250}
            className="absolute left-1/2 -translate-x-1/2 -top-[5px] lg:top-0 ml-0.5 w-10 lg:w-9 "
            priority
          />
        </PreFetchLink>

        <div className="absolute left-1/2 -translate-x-1/2 top-[26px] lg:top-6 nav-item-lg text-white">
          <PreFetchLink href={"/"} className={``}>
            Home
          </PreFetchLink>
        </div>
      </div>

      {/* Right side menu container */}
      <div className="w-full flex items-center bg-[#002620] h-[60px] lg:h-[50px] rounded-tl-full lg:rounded-tl-none rounded-r-full z-10 -ml-10 lg:-ml-0.5">
        <div className="w-full">
          {/* item for small screen */}
          <div className=" flex w-full justify-evenly lg:hidden">
            <NavCartBadgeSm isLoggedIn={isLoggedIn} />
            <PreFetchLink
              href={user ? "/dashboard/manage-account" : "/login"}
              className="nav-item"
            >
              {isLoggedIn && user?.profile_picture ? (
                <Image
                  src={user.profile_picture}
                  alt="User profile"
                  width={32}
                  height={32}
                  className="w-6 h-6 rounded-full object-cover "
                />
              ) : (
                <BiUser className="nav-icon" />
              )}
              <p className={`${isLoggedIn ? "pb-1 leading-tight" : "pb-0"}  `}>
                Account
              </p>
            </PreFetchLink>
          </div>
          {/* item for large screen */}
          <div className="hidden lg:flex justify-around ">
            <NavHoverEffect title={"company profile"}>
              <span className="nav-item-lg py-1">
                Company Profile <MdKeyboardArrowUp className="text-2xl" />
              </span>
            </NavHoverEffect>
            {/* <PreFetchLink
              href={"/used-device"}
              className="nav-item group"
              style={{ flexDirection: "row" }}
            >
              <p className="text-sm mr-1 group-hover:text-[#ee8045] duration-300">
                Used Device
              </p>
            </PreFetchLink> */}
            <PreFetchLink
              href={"/shop/offer"}
              className="nav-item group"
              style={{ flexDirection: "row" }}
            >
              <p className="text-sm mr-1 group-hover:text-[#ee8045] duration-300">
                Offers
              </p>
              <GoGift className="text-[21px] group-hover:text-[#ee8045] duration-300" />
            </PreFetchLink>
            <NavCountBadgesLg isLoggedIn={isLoggedIn} user={user} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
