"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuthUser } from "@/utils/getAuthUser";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { fireWishlistAdded } from "@/context/CounterContext";

const ShareDetails = ({ selectedVariant, quantity = 1 }) => {
  const [data, setData] = useState(null);
  const [currentUrl, setCurrentUrl] = useState("");
  const [wishlistAdding, setWishlistAdding] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/settings`)
      .then((res) => res.json())
      .then((json) => setData(json.data))
      .catch((err) => console.error(err));
  }, []);

  const rawNumber = data?.primary_phone_number || "";
  const cleanPhoneNumber = rawNumber.replace(/\D/g, "");
  const msg = "Hello! I want to know more about this product.";
  const whatsappMsg = `${currentUrl}\n\n${msg}`;
  const whatsappUrl = `https://wa.me/${cleanPhoneNumber}?text=${encodeURIComponent(whatsappMsg)}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Product Inquiry", url: currentUrl });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(currentUrl);
      alert("Link copied to clipboard!");
    }
  };

  const handleWishlist = async () => {
    if (wishlistAdding || wishlistAdded) return;

    const user = await getAuthUser();
    if (!user) {
      router.push("/login");
      return;
    }

    if (!selectedVariant?.id) return;

    setWishlistAdding(true);
    try {
      await clientFetchAPI("/customer/wishlists", "POST", {
        variant_id: selectedVariant.id,
        quantity,
      });

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "add_to_wishlist",
        ecommerce: {
          currency: "BDT",
          value: selectedVariant?.regular_price || 0,
          items: [
            {
              item_id: selectedVariant?.id,
              item_name: selectedVariant?.product_name,
              item_brand: selectedVariant?.brand?.name,
              item_category: selectedVariant?.category?.name,
              quantity: quantity,
              price: selectedVariant?.regular_price || 0,
            },
          ],
        },
      });

      setWishlistAdded(true);
      fireWishlistAdded();
      setTimeout(() => {
        router.push("/dashboard/wishlist");
      }, 600);
    } catch (err) {
      console.error("Wishlist error:", err);
    } finally {
      setWishlistAdding(false);
    }
  };

  // Removed background, shadow, and fixed dimensions for a "raw image" look
  const iconStyle =
    "transition-transform duration-300 group-hover:-translate-y-1 shrink-0";
  const wrapper =
    "flex flex-row-reverse items-center gap-1.5 group cursor-pointer group";
  const label =
    "text-[8px] lg:text-[12px] font-medium uppercase tracking-wider group-hover:text-gray-900 transition-colors";

  return (
    <div className="flex items-center justify-center lg:justify-end gap-2 lg:gap-6 lg:mb-4">
      {/* WhatsApp */}
      <Link
        prefetch={false}
        href={whatsappUrl}
        target="_blank"
        className="flex items-center gap-2 px-3  py-2 rounded-xl bg-gradient-to-br from-[#25D366] to-[#139049] shadow-sm cursor-pointer select-none"
      >
        <div className={iconStyle}>
          <Image
            src="/product-details/whatsapp.svg"
            alt="Whatsapp"
            width={32}
            height={32}
            className="w-6 lg:w-8 2xl:w-10 aspect-square "
            priority
          />
        </div>
        <span className={`${label} text-white`}>Whatsapp</span>
      </Link>

      {/* Wishlist */}
      <div
        onClick={handleWishlist}
        className="flex items-center gap-2 px-3  py-2 rounded-xl bg-gradient-to-br from-[#efb71e] to-[#c9952c] text-white shadow-sm cursor-pointer select-none"
      >
        <div className={`${iconStyle} ${wishlistAdding ? "opacity-50" : ""}`}>
          <Image
            src="/product-details/wishlist.svg"
            alt="Wishlist"
            width={32}
            height={32}
            className={`w-6 lg:w-8 2xl:w-10 aspect-square  ${wishlistAdded ? "animate-pulse" : ""}`}
          />
        </div>
        <span className={label}>
          {wishlistAdding ? "..." : wishlistAdded ? "Added!" : "Wishlist"}
        </span>
      </div>

      {/* Share */}
      <div
        onClick={handleShare}
        className="flex items-center gap-2 px-3  py-2 rounded-xl bg-gradient-to-br from-[#5d697a] to-[#32445c] text-white shadow-sm cursor-pointer select-none"
      >
        <div className={iconStyle}>
          <Image
            src="/product-details/share.svg"
            alt="Share"
            width={32}
            height={32}
            className="w-6 lg:w-8 2xl:w-10 aspect-square "
          />
        </div>
        <span className={label}>Share</span>
      </div>
    </div>
  );
};

export default ShareDetails;
