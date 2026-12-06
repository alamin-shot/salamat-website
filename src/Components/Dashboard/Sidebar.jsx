"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HiOutlineHome, HiX } from "react-icons/hi";
import { FaBars } from "react-icons/fa";
import { MdHome, MdLogout } from "react-icons/md";
import fetchAPI from "@/utils/fetchAPI";
import { logoutAction } from "@/app/actions/auth";
import { ImSpinner2 } from "react-icons/im";

const Sidebar = ({ mobileView = false, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileUser, setProfileUser] = useState(user);
  const pathname = usePathname();

  useEffect(() => {
    setProfileUser(user);
  }, [user]);

  useEffect(() => {
    const handleProfileUpdate = (event) => {
      if (event?.detail) {
        setProfileUser((prev) => ({ ...prev, ...event.detail }));
      }
    };

    window.addEventListener("userProfileUpdated", handleProfileUpdate);
    return () => {
      window.removeEventListener("userProfileUpdated", handleProfileUpdate);
    };
  }, []);

  const menuGroups = [
    {
      title: "Account",
      icon: "/icons/account.svg",
      items: [
        {
          name: "Manage My Account",
          icon: "/icons/manage-my-account.svg",
          href: "/dashboard/manage-account",
        },
        {
          name: "My Profile",
          icon: "/icons/my-profile.svg",
          href: "/dashboard/profile",
        },
        {
          name: "Address Account Book",
          icon: "/icons/address-book.svg",
          href: "/dashboard/address-book",
        },
        {
          name: "Elite Status",
          icon: "/icons/purchase-point.svg",
          href: "/dashboard/elite-status",
        },
        {
          name: "Coupons",
          icon: "/icons/coupon.svg",
          href: "/dashboard/coupons",
        },
      ],
    },
    {
      title: "Orders",
      icon: "/icons/order.svg",
      items: [
        // Added icons here so item.icon works
        {
          name: "My Bag",
          icon: "/icons/my-bag.svg",
          href: "/dashboard/my-bag",
        },
        {
          name: "All Orders",
          icon: "/icons/all-orders.svg",
          href: "/dashboard/all-orders",
        },
        {
          name: "My Wishlist",
          icon: "/icons/my-wishlist.svg",
          href: "/dashboard/wishlist",
        },
        {
          name: "Pending",
          icon: "/icons/pending.svg",
          href: "/dashboard/pending-order",
        },
        {
          name: "Confirmed",
          icon: "/icons/confirmed.svg",
          href: "/dashboard/confirmed-order",
        },
        {
          name: "Processing",
          icon: "/icons/processing.svg",
          href: "/dashboard/processing-order",
        },
        {
          name: "Ready to Ship",
          icon: "/icons/ready-to-ship.svg",
          href: "/dashboard/ready-to-ship",
        },
        {
          name: "Delivered",
          icon: "/icons/delivered.svg",
          href: "/dashboard/delivered",
        },
        {
          name: "Cancelled",
          icon: "/icons/cancelled.svg",
          href: "/dashboard/cancelled",
        },
        {
          name: "Return",
          icon: "/icons/returns.svg",
          href: "/dashboard/return",
        },
      ],
    },
    {
      title: "Reviews",
      icon: "/icons/review/reviews.svg",
      items: [
        {
          name: "To Reviews",
          icon: "/icons/review/to-review.svg",
          href: "/dashboard/to-reviews",
        },
        {
          name: "History",
          icon: "/icons/review/history.svg",
          href: "/dashboard/review-history",
        },
      ],
    },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };
  const [loading, setLoading] = useState(false);
  const handelLogout = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await fetchAPI("customer/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      await logoutAction();
    }
  };

  return (
    <div className="">
      <div className="w-full lg:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-50 ">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 text-2xl text-gray-700"
        >
          <FaBars />
        </button>
        <span className="font-semibold text-xl text-gray-800">Dashboard</span>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-[70]  h-[100dvh] bg-gray-50 overflow-y-auto custom-scrollbar transition-all duration-300 ease-in-out 
        ${isOpen ? "translate-x-0 w-full" : "-translate-x-full lg:translate-x-0 lg:w-full w-[300px]"}
        p-4 lg:p-6 border-r border-gray-200 lg:block shadow-2xl lg:shadow-none `}
      >
        <div className="lg:hidden flex justify-end mb-4">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-2xl text-gray-500 hover:text-red-500"
          >
            <HiX />
          </button>
        </div>
        <div className="flex items-center p-4 bg-white rounded-2xl shadow-sm mb-6">
          <Link
            href={"/dashboard/profile"}
            className="relative w-14 h-14 rounded-full overflow-hidden border"
          >
            <Image
              src={
                profileUser
                  ? profileUser?.profile_picture || "/profile-image.jpg"
                  : "/icons/profile.webp"
              }
              alt="User Avatar"
              fill
              className="object-cover"
            />
          </Link>
          <div className="ml-3">
            <h2 className="font-bold text-lg text-gray-800">
              {profileUser?.name}
            </h2>
            <p className="text-xs text-gray-500 font-thin">
              {profileUser?.email}
            </p>
          </div>
        </div>
        {menuGroups.map((group, index) => (
          <div key={index} className="mb-6">
            <div className="flex items-center gap-2 mb-3 px-2">
              <Image src={group.icon} width={30} height={30} alt="icon" />
              <h3 className="text-xl font-semibold text-gray-700">
                {group.title}
              </h3>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              {group.items.map((item, idx) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={idx}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`group relative flex items-center justify-between p-4 transition-all duration-300 ease-in-out 
                  ${isActive ? "bg-secondary/10 shadow-sm" : "bg-white hover:bg-gray-50"} 
                 ${idx !== group.items.length - 1 ? "border-b border-gray-100" : ""}`}
                  >
                    <div
                      className={`absolute left-0 top-0 h-full w-1 bg-secondary transition-transform duration-300 ease-out
                      ${isActive ? "scale-y-100" : "scale-y-0"}`}
                    />

                    {/* Content wrapper with translate animation */}
                    <div
                      className={`flex items-center gap-3 transition-transform duration-300 ease-in-out
                   ${isActive ? "translate-x-3" : ""}`}
                    >
                      {item.icon && (
                        <div>
                          <Image
                            src={item.icon}
                            width={28}
                            height={28}
                            alt={item.name}
                          />
                        </div>
                      )}
                      <span
                        className={`text-sm transition-colors duration-300 
                     ${isActive ? "text-secondary font-semibold" : "text-gray-500 group-hover:text-gray-900"}`}
                      >
                        {item.name}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Logout Button */}
        <button
          type="button"
          onClick={handelLogout}
          disabled={loading}
          className={`flex items-center justify-center gap-2 w-full px-4 py-4 rounded-xl text-white transition-all duration-300 
                ${loading ? "bg-red-400 cursor-not-allowed" : "bg-red-500 cursor-pointer hover:bg-red-600"}`}
        >
          {loading ? (
            <>
              <ImSpinner2 className="animate-spin text-lg" />
              <span>Logging out...</span>
            </>
          ) : (
            <>
              <MdLogout className="text-lg" />
              <span>Logout</span>
            </>
          )}
        </button>

        <div className="bg-transparent h-17 lg:h-15"></div>
      </aside>
    </div>
  );
};

export default Sidebar;
