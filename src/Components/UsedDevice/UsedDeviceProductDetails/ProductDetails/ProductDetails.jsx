"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import Image from "next/image";
import Breadcrumbs from "@/Components/ReuseableComponent/ProductDetails/ProductBreadcrumbs";
import { GoGift } from "react-icons/go";
import PricingSelector from "./PricingSelector";
import { MdMoney } from "react-icons/md";

import Loader from "@/Components/Loader/Loader";
import RelatedProducts from "./RelatedProducts";
import { useRouter } from "next/navigation";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { getAuthUser } from "@/utils/getAuthUser";
import { MdArrowForwardIos } from "react-icons/md";
import ShareDetails from "./ShareDetails";
import { fireCartAdded } from "@/context/CounterContext";
import Banner from "@/Components/ReuseableComponent/Banner";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ImageModal from "@/Components/PreownedDevice/ImageModal";
import { Box, Minus, Plus, ShoppingCart } from "lucide-react";
import DynamicPills from "./DynamicPills";
import ProductVideo from "@/Components/ReuseableComponent/ProductDetails/ProductVideo";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Coupon from "@/Components/ReuseableComponent/ProductDetails/Coupon";
import GiftForUser from "@/Components/ReuseableComponent/ProductDetails/Gift/GiftForUser";
import Link from "next/link";
import ShippingDetails from "@/Components/ReuseableComponent/ProductDetails/ShippingDetails";
import ProductBenefits from "@/Components/ReuseableComponent/ProductDetails/ProductBenefits";
import TekzoCareCard from "../TekzoCare/TekzoCareCard";

export default function ProductDetails({
  productDetails,
  relatedProductsData,
}) {
  // console.log("data:----", productDetails);

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const variantContainerRef = useRef(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedCare, setSelectedCare] = useState(null);
  const [selectedGift, setSelectedGift] = useState(null);
  const router = useRouter();

  // useCallback keeps these stable across renders — prevents infinite loops
  // in GiftPopup/TekzoCarePopup whose useEffects depend on these callbacks
  const handleCareSelect = useCallback((care) => setSelectedCare(care), []);
  const handleGiftSelect = useCallback(
    (giftId) => setSelectedGift(giftId || null),
    [],
  );

  // Stable object for care amount lookup — cares[].amounts[].variant_id matches product_variant_id
  const careVariant = useMemo(
    () => ({ id: productDetails?.product_variant_id }),
    [productDetails?.product_variant_id],
  );

  const availableVariants =
    productDetails?.variants?.filter(
      (v) => v.stock === true || v.stock === 1,
    ) || [];

  useEffect(() => {
    if (productDetails?.variants?.length > 0) {
      const inStockVariants = productDetails.variants.filter(
        (v) => v.stock === true || v.stock === 1,
      );

      // 2. fallback: variant
      const defaultVariant =
        inStockVariants.length > 0
          ? inStockVariants[0]
          : productDetails.variants[0];

      setSelectedVariant(defaultVariant);

      // image sync
      if (productDetails?.images) {
        const matchingImgIndex = productDetails.images.findIndex(
          (img) => img.attribute?.id === defaultVariant.attribute?.id,
        );
        if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
      }
    }
  }, [productDetails]);

  useEffect(() => {
    const activeImgColorId =
      productDetails?.images?.[activeIndex]?.attribute?.id;
    if (!activeImgColorId) return;

    if (selectedVariant?.attribute?.id === activeImgColorId) return;

    const colorVariants = productDetails?.variants?.filter(
      (v) => v.attribute?.id === activeImgColorId,
    );

    if (colorVariants.length > 0) {
      const inStock = colorVariants.find(
        (v) => v.stock === true || v.stock === 1,
      );
      setSelectedVariant(inStock || colorVariants[0]);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (selectedVariant) setQuantity(1);
  }, [selectedVariant?.id]);

  useEffect(() => {
    if (selectedVariant && variantContainerRef.current) {
      const activeElement = variantContainerRef.current.querySelector(
        `[data-id="${selectedVariant.id}"]`,
      );
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [selectedVariant]);

  const saveToLocalCart = (quantity = 1) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const slug = productDetails?.slug || productDetails?.id?.toString();

    // Check if pre_owned_id already exists in cart
    const preOwnedExists = cart.some(
      (item) => item.pre_owned_id === productDetails?.id,
    );

    // If pre_owned_id already exists, don't add it again
    if (preOwnedExists) {
      console.log("Pre-owned item already in cart, skipping duplicate");
      return;
    }

    const existingIndex = cart.findIndex(
      (item) => item.slug === slug && item.variantId === productDetails?.id,
    );
    if (existingIndex !== -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      const productImage =
        productDetails?.images?.[0]?.image_path ||
        productDetails?.product_image ||
        "";
      cart.push({
        slug: slug,
        productId: productDetails?.product_id || 0,
        variantId: productDetails?.id,
        productVariantId: productDetails?.product_variant_id || 0,
        quantity,
        pre_owned_id: productDetails?.id,
        productName: productDetails?.product_name || "",
        productImage,
        variantPrice:
          productDetails?.final_price ?? productDetails?.regular_price ?? 0,
        regularPrice:
          productDetails?.regular_price ?? productDetails?.final_price ?? 0,
        bookingAmount: productDetails?.booking_amount || 0,
        ...(selectedGift
          ? (() => {
              const giftItem = productDetails?.gift_products?.find(
                (g) => String(g.gift_id) === String(selectedGift),
              );
              const gp = giftItem?.product || giftItem;
              return {
                giftId: String(selectedGift),
                giftProductName: gp?.product_name || "",
                giftProductImage: gp?.product_image || "",
              };
            })()
          : {}),
        ...(selectedCare?.care_id
          ? {
              tekzoCareId: String(selectedCare.care_id),
              tekzoCarePlanName: selectedCare.planName || "",
              tekzoCareAmount: selectedCare.amount ?? 0,
            }
          : {}),
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    try {
      const user = await getAuthUser();
      if (user) {
        const cartPayload = {
          variant_id: productDetails?.product_variant_id,
          pre_owned_id: productDetails?.id,
          quantity,
          ...(productDetails?.booking_amount
            ? { booking_amount: productDetails.booking_amount }
            : {}),
          ...(productDetails?.purchase_point
            ? { purchase_point: productDetails.purchase_point }
            : {}),
        };
        if (selectedGift) cartPayload.gift_id = selectedGift;
        if (selectedCare?.care_id) cartPayload.care_id = selectedCare.care_id;
        await clientFetchAPI(`/customer/carts`, "POST", cartPayload);
      } else {
        saveToLocalCart(quantity);
      }
      router.push("/checkout");
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(quantity);
      router.push("/checkout");
    } finally {
      setBuyingNow(false);
    }
  };

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);

    try {
      const user = await getAuthUser();

      if (!user) {
        // User is not logged in - redirect to login
        router.push("/login");
        setAddingToCart(false);
        return;
      }

      const cartPayload = {
        variant_id: productDetails?.product_variant_id,
        pre_owned_id: productDetails?.id,
        quantity,
        ...(productDetails?.booking_amount
          ? { booking_amount: productDetails.booking_amount }
          : {}),
        ...(productDetails?.purchase_point
          ? { purchase_point: productDetails.purchase_point }
          : {}),
      };
      if (selectedGift) cartPayload.gift_id = selectedGift;
      if (selectedCare?.care_id) cartPayload.care_id = selectedCare.care_id;
      await clientFetchAPI(`/customer/carts`, "POST", cartPayload);
      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } catch (err) {
      console.error("Add to Cart Error:", err);
      // Fallback to local cart on error
      saveToLocalCart(quantity);
      setIsAdded(true);
      fireCartAdded();
      setTimeout(() => setIsAdded(false), 2000);
    } finally {
      setAddingToCart(false);
    }
  };

  if (!productDetails || !selectedVariant) {
    return <Loader />;
  }

  const availability = true;
  return (
    <div className="">
      <Banner
        image={productDetails?.brand?.shop_banner}
        title={productDetails?.brand?.name}
        logo={productDetails?.brand?.primary_logo}
      />
      <div className="my-rounded-t bg-white  mt-3 lg:mt-5 ">
        <div className="my-rounded lg:pb-0">
          <div className="bg-dark my-rounded-t p-4  lg:p-8 ">
            <Breadcrumbs product={productDetails} from={"productDetails"} />
          </div>
          <div className="bg-[#E7E9EB] my-rounded-b  pb-5 lg:pb-0 overflow-hidden grid grid-cols-1 lg:grid-cols-3  ">
            {/* LEFT SIDE: Product Info */}
            <div className="  rounded-bl-[40px] bg-dark px-4 lg:px-8  space-y-3 lg:space-y-4 order-2 lg:order-1 my-rounded-b">
              <h1 className="text-3xl text-gray-800">
                {productDetails?.product_name}
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed">
                {productDetails?.headline}
              </p>

              <div className="flex items-center justify-between lg:justify-start lg:gap-8 text-sm mt-4 *:whitespace-nowrap text-gray-500">
                <p>
                  <span className="font-semibold">SKU:</span>{" "}
                  {selectedVariant?.sku || "N/A"}
                </p>
                <span>|</span>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  <span
                    className={`text-secondary font-bold ${productDetails?.is_stock === true ? "text-secondary" : "text-red-500"}`}
                  >
                    {productDetails?.is_stock === true
                      ? "Available"
                      : "Out of Stock"}
                  </span>
                </p>
              </div>

              {/* compare section */}
              <div className="lg:hidden flex items-center justify-between  lg:gap-4  text-[10px] lg:text-sm *:whitespace-nowrap text-gray-500">
                <button
                  onClick={""}
                  className=" flex gap-1 items-center  px-3 py-1 rounded-xl cursor-pointer"
                >
                  <span className="font-semibold text-gray-700">Compare</span>
                  <Image
                    src={"/sidebar-icons/compare.png"}
                    alt="compare icon"
                    width={400}
                    height={400}
                    className="w-8"
                  ></Image>
                </button>

                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>

                {/* Color Section */}
                <div className="">
                  <span className="font-semibold text-gray-700">Color:</span>{" "}
                  <span className="font-bold text-gray-700">
                    {/* {selectedVariant?.attribute?.color} */}
                  </span>
                </div>
                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>
                {/* Status Section */}
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
                  <PreFetchLink prefetch={false} href={`/`}>
                    <Image
                      src={productDetails?.brand?.primary_logo}
                      alt="brand icon"
                      width={400}
                      height={400}
                      className="w-15 h-auto"
                    ></Image>
                  </PreFetchLink>
                </div>
              </div>

              <PricingSelector
                productDetails={productDetails}
                quantity={quantity}
                setQuantity={setQuantity}
              />

              {/* VARIANTS LIST FOR MOBILE */}
              <div className="flex-1 shadow-sm bg-white z-10 rounded-xl max-h-[350px] p-2 lg:hidden grid grid-cols-2 items-stretch content-start gap-1 overflow-y-auto">
                {productDetails?.variants?.map((item) => (
                  <div
                    key={item.id}
                    className="text-center px-2 py-3 text-sm font-medium rounded-lg border border-primary bg-secondary text-white break-all"
                  >
                    <span className="w-full px-1">{item?.name}:</span>
                    <span className="w-full px-1">{item?.value}</span>
                  </div>
                ))}
              </div>

              {/* coupon */}
              <Coupon productDetails={productDetails}></Coupon>

              {/* gift */}
              <div className="lg:hidden">
                <GiftForUser
                  productDetails={productDetails}
                  onGiftSelect={handleGiftSelect}
                ></GiftForUser>
              </div>

              <div className="hidden lg:block">
                <GiftForUser
                  productDetails={productDetails}
                  onGiftSelect={handleGiftSelect}
                ></GiftForUser>
              </div>

              <div className="hidden lg:block pb-5">
                {/* Action Buttons */}
                {productDetails?.is_stock ? (
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    {/* Buy Now Button */}
                    <button
                      onClick={handleBuyNow}
                      disabled={buyingNow}
                      className="bg-gradient-to-r from-[#f79904] to-secondary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
                    >
                      {buyingNow ? "Processing..." : "Buy Now"}
                    </button>

                    {/* Add to Cart Button */}
                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart || isAdded}
                      className=" p-[1.5px] rounded-[20px] gradient overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70"
                    >
                      <div className="bg-white rounded-[20px] w-full h-full py-2.5 lg:py-4 flex justify-center items-center ">
                        <span className="font-semibold lg:font-bold bg-clip-text text-transparent gradient">
                          {addingToCart
                            ? "Adding..."
                            : isAdded
                              ? "Added!"
                              : "Add to Bag"}
                        </span>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="mt-6">
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-600 py-4 rounded-xl font-bold cursor-not-allowed"
                    >
                      Out of Stock
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* MIDDLE: PHOTO SLIDER bg-dark */}
            <div className="relative bg-dark order-1 lg:order-2">
              <div className="  max-w-[480px] lg:max-w-[380px] 2xl:max-w-[480px] m-auto px-4 lg:px-0 pb-6 flex flex-col items-center justify-center  gap-4">
                <div
                  className="relative w-full aspect-3/4  border border-gray-100 rounded-xl bg-white cursor-pointer group my-rounded overflow-hidden"
                  onClick={() => setIsImageModalOpen(true)}
                >
                  <Swiper
                    modules={[Navigation]}
                    navigation={{
                      nextEl: ".swiper-button-next-custom",
                      prevEl: ".swiper-button-prev-custom",
                    }}
                    onSlideChange={(swiper) =>
                      setActiveIndex(swiper.activeIndex)
                    }
                    className="w-full h-full"
                  >
                    {(() => {
                      // Fallback: if no images array, create one from product_image
                      const imagesArray =
                        productDetails?.images &&
                        productDetails.images.length > 0
                          ? productDetails.images
                          : productDetails?.product_image
                            ? [{ image_path: productDetails.product_image }]
                            : [];

                      return imagesArray.map((item, i) => (
                        <SwiperSlide
                          key={i}
                          className="w-full h-full flex items-center justify-center overflow-hidden"
                        >
                          <Image
                            src={
                              item?.image_path?.includes(
                                "https://d2c2zgda4zwbg9.cloudfront.net/",
                              )
                                ? item.image_path
                                : "/placeholder.jpg"
                            }
                            alt={`${productDetails.product_name} ${item?.attribute?.name}`}
                            fill
                            priority={i === 0}
                            className="object-cover object-center "
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </SwiperSlide>
                      ));
                    })()}
                  </Swiper>

                  {/* Zoom Indicator */}
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to zoom
                  </div>

                  {/* Custom Navigation Buttons */}
                  <button
                    className="swiper-button-prev-custom absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg
                      className="w-6 h-6 text-gray-800"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    className="swiper-button-next-custom absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg
                      className="w-6 h-6 text-gray-800"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>

                {/* Custom Pagination Outside Image */}
                {(() => {
                  const imagesArray =
                    productDetails?.images && productDetails.images.length > 0
                      ? productDetails.images
                      : productDetails?.product_image
                        ? [{ image_path: productDetails.product_image }]
                        : [];

                  return imagesArray.length > 1 ? (
                    <div className="flex justify-center items-center gap-1 w-full px-4">
                      {imagesArray.map((_, index) => (
                        <div
                          key={index}
                          className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                            index === activeIndex
                              ? "bg-primary w-12"
                              : "bg-gray-300 w-4"
                          }`}
                          onClick={() => {
                            const swiperInstance =
                              document.querySelector(".swiper")?.swiper;
                            if (swiperInstance) {
                              swiperInstance.slideTo(index);
                            }
                          }}
                        />
                      ))}
                    </div>
                  ) : null;
                })()}
              </div>
            </div>

            {/* RIGHT SIDE: VARIANTS */}
            <div className="order-3 flex flex-col gap-3 pt-4 lg:pt-0 lg:pb-5 px-4 lg:px-8 lg:bg-dark rounded-br-[40px]">
              <ShareDetails
                selectedVariant={selectedVariant}
                quantity={quantity}
              />
              <div className="hidden lg:flex items-center justify-between  lg:gap-4  text-[10px] sm:text-xs 2xl:text-sm *:whitespace-nowrap text-gray-500">
                <button className="flex gap-1 items-center  px-3 py-1 rounded-xl cursor-pointer">
                  <span className="font-semibold text-gray-700">Compare</span>
                  <Image
                    src={"/sidebar-icons/compare.png"}
                    alt="compare icon"
                    width={400}
                    height={400}
                    className="w-9 lg:w-7 2xl:w-9"
                  ></Image>
                </button>

                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>

                {/* Color Section */}
                <p>
                  <span className="font-semibold text-gray-700">Color:</span>{" "}
                  <span className="font-bold text-gray-700">
                    {/* {selectedVariant?.attribute?.color} */}
                  </span>
                </p>
                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>
                {/* Status Section */}
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
                  <Link prefetch={false} href={`#`} className="inline-block">
                    <Image
                      src={productDetails?.brand?.primary_logo}
                      alt="brand icon"
                      width={400}
                      height={400}
                      className="w-15 lg:w-13 2xl:w-15 h-auto"
                    ></Image>
                  </Link>
                </div>
              </div>

              <div className="lg:h-[130px] 2xl:h-[150px] bg-white shadow-sm z-10 rounded-xl   p-4 lg:p-2 2xl:p-4 hidden lg:grid grid-cols-2 items-stretch content-start gap-2 lg:gap-1.5  overflow-y-auto">
                {productDetails?.is_box && (
                  <div className="text-center px-2 py-3 text-sm font-medium rounded-lg border border-primary bg-secondary text-white break-all">
                    Original Box Available
                  </div>
                )}
                {productDetails?.variants?.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-center text-center items-center px-2 lg:py-2 2xl:py-2.5 text-sm lg:text-xs 2xl:text-sm font-medium rounded-lg border border-primary bg-secondary text-white break-all"
                  >
                    <div>
                      <span className="w-full px-1">{item?.name}:</span>
                      <span className="w-full px-1">{item?.value}</span>
                    </div>
                  </div>
                ))}
                {productDetails?.battery_health && (
                  <div className="text-center px-2 py-3 text-sm font-medium rounded-lg border border-primary bg-secondary text-white break-all">
                    <span className="w-full px-1">Battery Health:</span>
                    <span className="w-full px-1">
                      {productDetails?.battery_health}%
                    </span>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="flex lg:hidden items-center gap-3  py-2 rounded-2xl self-start lg:self-center whitespace-nowrap">
                <div className="text-indigo-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-gray-900">
                    {productDetails?.avg_rating}
                  </span>
                  <span className="text-xs font-medium text-indigo-400 font-sans">
                    ({productDetails?.total_review} Customers Reviews)
                  </span>
                </div>
              </div>

              <div className="lg:hidden text-gray-600 text-sm border border-gray-300 rounded-xl p-3 ">
                <span className="inline-block text-xs py-2 px-3 mb-3 bg-gray-100 rounded-lg">
                  Key Features
                </span>
                <div
                  className="text-xs"
                  dangerouslySetInnerHTML={{
                    __html: productDetails?.short_description,
                  }}
                ></div>
              </div>
              {/* view count and others */}
              <div className="space-y-2 lg:space-y-3">
                {/* shipping and view count */}
                <div className="relative flex gap-2 lg:gap-3 w-full ">
                  {/* Viewers Card - Took 50% width */}
                  <div className="w-[50%] bg-white lg:bg-[#E7E9EB] flex px-2 2xl:px-4 py-2 2xl:py-3 gap-2 lg:gap-3 items-center rounded-xl lg:rounded-2xl">
                    <div className="w-6 lg:w-8 2xl:w-9 shrink-0 text-indigo-500">
                      <Image
                        src={"/product-details/view-icon.svg"}
                        alt="tuck image"
                        width={400}
                        height={400}
                        className="w-full"
                      ></Image>
                    </div>
                    <span className="text-[10px] 2xl:text-xs font-semibold text-gray-700">
                      21 peoples are viewing this product
                    </span>
                  </div>

                  {/* Shipping Details Component - Took perfect 50% width */}
                  <div className="w-[50%] ">
                    <ShippingDetails />
                  </div>
                </div>
                <TekzoCareCard
                  careData={productDetails?.cares}
                  selectedVariant={careVariant}
                  selectedCare={selectedCare}
                  onCareSelect={handleCareSelect}
                  productDetail={productDetails}
                ></TekzoCareCard>
                <ProductBenefits
                  productDetails={productDetails}
                ></ProductBenefits>
                <button className="lg:hidden bg-white w-full rounded-xl py-3 text-secondary font-semibold text-sm">
                  Discount Amount: 0৳
                </button>
                <div className="lg:hidden">
                  {/* Action Buttons */}
                  {productDetails?.is_stock ? (
                    <div className="flex flex-col gap-2">
                      {/* Buy Now Button */}
                      <button
                        onClick={handleBuyNow}
                        disabled={buyingNow}
                        className="bg-gradient-to-r from-[#f79904] to-secondary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center disabled:opacity-70"
                      >
                        {buyingNow ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Processing...
                          </>
                        ) : (
                          "Buy Now"
                        )}
                      </button>

                      {/* Add to Cart Button */}
                      <button
                        onClick={handleAddToCart}
                        disabled={addingToCart || isAdded}
                        className="relative p-[1.5px] rounded-xl gradient overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70 flex"
                      >
                        {/* Added flex, items-center, justify-center, and a height/padding to give the button shape */}
                        <div className="bg-white rounded-[11px] w-full flex items-center justify-center py-3 px-4">
                          <span className="font-semibold text-sm bg-clip-text text-transparent gradient flex items-center justify-center gap-2">
                            {addingToCart ? (
                              <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Adding...</span>
                              </>
                            ) : isAdded ? (
                              "Added!"
                            ) : (
                              <>
                                <ShoppingCart
                                  size={16}
                                  className="text-current"
                                />
                                <span>Add to Cart</span>
                              </>
                            )}
                          </span>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="">
                      <button
                        disabled
                        className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-bold cursor-not-allowed"
                      >
                        Out of Stock
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <DynamicPills productDetails={productDetails} />
        </div>
      </div>
      {/* <ProductVideo></ProductVideo> */}
      {/* <RelatedProducts relatedProductsData={relatedProductsData} /> */}
      {/* Image Modal */}
      <ImageModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        images={(() => {
          const imagesArray =
            productDetails?.images && productDetails.images.length > 0
              ? productDetails.images
              : productDetails?.product_image
                ? [{ image_path: productDetails.product_image }]
                : [];

          return imagesArray.map((img) => ({
            image: img?.image_path?.includes(
              "https://d2c2zgda4zwbg9.cloudfront.net/",
            )
              ? img.image_path
              : "/placeholder.jpg",
          }));
        })()}
        initialIndex={activeIndex}
        productTitle={productDetails?.product_name}
      />
    </div>
  );
}
