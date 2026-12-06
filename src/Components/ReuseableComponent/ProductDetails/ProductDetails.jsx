"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Breadcrumbs from "@/Components/ReuseableComponent/ProductDetails/ProductBreadcrumbs";
import Banner from "../Banner";
import PricingSelector from "./PricingSelector";
import DynamicPills from "@/Components/ReuseableComponent/ProductDetails/DynamicPills";
import Loader from "@/Components/Loader/Loader";
import RelatedProducts from "./RelatedProducts";
import { useRouter } from "next/navigation";
import clientFetchAPI from "@/utils/clientFetchAPI";
import { getAuthUser } from "@/utils/getAuthUser";
import ShareDetails from "./ShareDetails";
import { fireCartAdded } from "@/context/CounterContext";
import { Minus, Plus } from "lucide-react";
import TekzoCareCard from "./TekzoCare/TekzoCareCard";
import ProductBenefits from "./ProductBenefits";
import ShippingDetails from "./ShippingDetails";
import GiftForUser from "./Gift/GiftForUser";
import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import Coupon from "./Coupon";
import PreFetchLink from "../CustomUIComponent/PreFetchLink";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import styles from "./ProductDetails.module.css";

// Utility function to extract storage capacity and convert to bytes for sorting
const getStorageInBytes = (storageString) => {
  if (!storageString) return -1;

  const match = storageString.match(/(\d+(?:\.\d+)?)\s*(TB|GB|MB)/i);
  if (!match) return -1;

  const value = parseFloat(match[1]);
  const unit = match[2].toUpperCase();

  switch (unit) {
    case "TB":
      return value * 1024 * 1024 * 1024 * 1024;
    case "GB":
      return value * 1024 * 1024 * 1024;
    case "MB":
      return value * 1024 * 1024;
    default:
      return -1;
  }
};

// Sort variants by storage capacity (largest first) then alphabetically
const sortVariantsByStorage = (variants) => {
  return variants;
  // return [...variants].sort((a, b) => {
  //   const aStorage = getStorageInBytes(a?.attribute_value || "");
  //   const bStorage = getStorageInBytes(b?.attribute_value || "");

  //   // If both have storage, sort by storage descending
  //   if (aStorage !== -1 && bStorage !== -1) {
  //     return bStorage - aStorage;
  //   }

  //   // If only a has storage, put it first
  //   if (aStorage !== -1) return -1;

  //   // If only b has storage, put it first
  //   if (bStorage !== -1) return 1;

  //   // If neither has storage, sort alphabetically
  //   return (a?.attribute_value || "").localeCompare(b?.attribute_value || "");
  // });
};

export default function ProductDetails({
  productDetails,
  relatedProductsData,
}) {
  const [selectedVariant, setSelectedVariant] = useState(() => {
    if (!productDetails?.variants?.length) return null;
    const inStock = productDetails.variants.filter(
      (v) => v.stock === true || v.stock === 1,
    );
    return inStock.length > 0 ? inStock[0] : productDetails.variants[0];
  });
  const [activeIndex, setActiveIndex] = useState(() => {
    if (!productDetails?.variants?.length || !productDetails?.images) return 0;
    const inStock = productDetails.variants.filter(
      (v) => v.stock === true || v.stock === 1,
    );
    const defaultVariant =
      inStock.length > 0 ? inStock[0] : productDetails.variants[0];
    const idx = productDetails.images.findIndex(
      (img) => img.attribute?.id === defaultVariant?.attribute?.id,
    );
    return idx !== -1 ? idx : 0;
  });
  const [selectedGiftId, setSelectedGiftId] = useState(
    () => productDetails?.gift_products?.[0]?.gift_id || "",
  );
  const variantContainerDesktopRef = useRef(null);
  const variantContainerRef = useRef(null);
  const [addingToCart, setAddingToCart] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedTekzoCare, setSelectedTekzoCare] = useState(null);
  const [compareAdded, setCompareAdded] = useState(false);
  const [buyingNow, setBuyingNow] = useState(false);
  const router = useRouter();
  const { addToCompare } = useCompare();

  const availableVariants = useMemo(() => {
    const variants =
      productDetails?.variants?.filter(
        (v) => v.stock === true || v.stock === 1,
      ) || [];
    return sortVariantsByStorage(variants);
  }, [productDetails?.variants]);

  const handleDecrement = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };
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
    const ref =
      variantContainerDesktopRef.current || variantContainerRef.current;
    if (selectedVariant && ref) {
      const activeElement = ref.querySelector(
        `[data-id="${selectedVariant.id}"]`,
      );
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [selectedVariant]);

  useEffect(() => {
    localStorage.removeItem("userGiftData");
  }, []);

  useEffect(() => {
    if (!selectedGiftId && productDetails?.gift_products?.length > 0) {
      setSelectedGiftId(productDetails.gift_products[0]?.gift_id || "");
    }
  }, [productDetails, selectedGiftId]);

  const saveToLocalCart = (quantity = 1) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existingIndex = cart.findIndex(
      (item) =>
        item.slug === productDetails.slug &&
        item.variantId === selectedVariant.id,
    );

    const selectedGiftObj = selectedGiftId
      ? productDetails?.gift_products?.find(
          (g) => String(g.gift_id) === String(selectedGiftId),
        )
      : null;

    const cartItem = {
      slug: productDetails.slug,
      productId: productDetails.id,
      variantId: selectedVariant.id,
      quantity,
      // Cache product info so checkout page doesn't need to re-fetch from API
      productName: productDetails.product_name,
      productImage:
        selectedVariant.attribute?.image ||
        productDetails.product_image ||
        productDetails.images?.[0]?.image_path ||
        "",
      variantPrice:
        selectedVariant.final_price ||
        (selectedVariant.discount_amount > 0
          ? Math.max(
              0,
              (selectedVariant.regular_price || 0) -
                (selectedVariant.discount_amount || 0),
            )
          : selectedVariant.regular_price) ||
        0,
      regularPrice: selectedVariant.regular_price || 0,
      maxRetailPrice:
        productDetails.max_retail_price ||
        productDetails.regular_price ||
        selectedVariant.regular_price ||
        0,
      variantAttr: selectedVariant.attribute_value || "",
      variantSku: selectedVariant?.sku || "",
      productBrand: productDetails?.brand?.name || "",
      productCategory: productDetails?.category?.name || "",
      bookingAmount: productDetails.booking_amount || 0,
      ...(selectedGiftId
        ? {
            giftId: String(selectedGiftId),
            // Gift product data stored in cart item — no separate localStorage key needed
            giftProductName: selectedGiftObj?.product?.product_name || "",
            giftProductImage: selectedGiftObj?.product?.product_image || "",
          }
        : {}),
      ...(selectedTekzoCare?.care_id
        ? {
            tekzoCareId: selectedTekzoCare.care_id,
            tekzoCareAmount: selectedTekzoCare.amount,
            tekzoCarePlanName: selectedTekzoCare.planName,
          }
        : {}),
    };

    if (existingIndex !== -1) {
      cart[existingIndex] = cartItem;
    } else {
      cart.push(cartItem);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const handleBuyNow = async () => {
    if (buyingNow) return;
    setBuyingNow(true);

    // const gtmPayload = {
    //   event: "add_to_cart",
    //   ecommerce: {
    //     currency: "BDT",
    //     value: selectedVariant?.regular_price || 0,
    //     items: [
    //       {
    //         item_id: productDetails?.id,
    //         item_name: productDetails?.product_name,
    //         item_brand: productDetails?.brand?.name,
    //         item_category: productDetails?.category?.name,
    //         item_sku: selectedVariant?.sku,
    //         item_variant: selectedVariant?.attribute_value ? selectedVariant.attribute_value.split(',').join('/') : "",
    //         quantity,
    //         price: selectedVariant?.regular_price || 0,
    //       },
    //     ],
    //   },
    // };

    try {
      const user = await getAuthUser();
      if (user) {
        await clientFetchAPI(`/customer/carts`, "POST", {
          variant_id: selectedVariant.id,
          quantity,
          ...(productDetails?.booking_amount
            ? { booking_amount: productDetails.booking_amount }
            : {}),
          ...(productDetails?.purchase_point
            ? { purchase_point: productDetails.purchase_point }
            : {}),
          ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
          ...(selectedTekzoCare?.care_id
            ? { care_id: selectedTekzoCare.care_id }
            : {}),
        });
      } else {
        // Guest: cart item includes giftId, giftProductName, giftProductImage, tekzoCare* — no separate keys needed
        saveToLocalCart(quantity);
      }
      // window.dataLayer = window.dataLayer || [];
      // window.dataLayer.push(gtmPayload);
    } catch (err) {
      console.error("Buy Now error:", err);
      saveToLocalCart(quantity);
    } finally {
      setBuyingNow(false);
      router.push("/checkout");
    }
  };
  // // viewer count
  // const [viewers, setViewers] = useState(() => {
  //   return Math.floor(Math.random() * (100 - 30 + 1)) + 50;
  // });

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setViewers((prev) => {
  //       const change = Math.random() > 0.5 ? 1 : -1;
  //       const newViewers = prev + change;

  //       if (newViewers < 30) return 36;
  //       if (newViewers > 100) return 57;

  //       return newViewers;
  //     });
  //   }, 4000);

  //   return () => clearInterval(interval);
  // }, []);

  const handleAddToCart = async () => {
    if (addingToCart || isAdded) return;
    setAddingToCart(true);
    try {
      const user = await getAuthUser();
      if (user) {
        await clientFetchAPI(`/customer/carts`, "POST", {
          variant_id: selectedVariant.id,
          quantity,
          ...(productDetails?.booking_amount
            ? { booking_amount: productDetails.booking_amount }
            : {}),
          ...(productDetails?.purchase_point
            ? { purchase_point: productDetails.purchase_point }
            : {}),
          ...(selectedGiftId ? { gift_id: selectedGiftId } : {}),
          ...(selectedTekzoCare?.care_id
            ? { care_id: selectedTekzoCare.care_id }
            : {}),
        });
        // GTM Event
        window.dataLayer = window.dataLayer || [];

        window.dataLayer.push({
          event: "add_to_cart",
          ecommerce: {
            currency: "BDT",
            value: selectedVariant?.regular_price || 0,
            items: [
              {
                item_id: productDetails?.id,
                item_name: productDetails?.product_name,
                item_brand: productDetails?.brand?.name,
                item_category: productDetails?.category?.name,
                item_variant: selectedVariant?.sku,
                quantity: quantity,
                price: selectedVariant?.regular_price || 0,
              },
            ],
          },
        });

        setIsAdded(true);
        fireCartAdded();
        setTimeout(() => setIsAdded(false), 2000);
      } else {
        router.push("/login");
      }
    } catch (err) {
      console.error("Add to Cart Error:", err);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleVariantClick = (variant) => {
    setSelectedVariant(variant);
    if (productDetails?.images) {
      const matchingImgIndex = productDetails.images.findIndex(
        (img) => img.attribute?.id === variant.attribute?.id,
      );
      if (matchingImgIndex !== -1) setActiveIndex(matchingImgIndex);
    }
  };

  const handleAddToCompare = () => {
    addToCompare(productDetails);
    setCompareAdded(true);
    router.push("/compare");
    setTimeout(() => setCompareAdded(false), 2000);
  };

  const currentActiveColorId = useMemo(
    () => productDetails?.images?.[activeIndex]?.attribute?.id,
    [productDetails?.images, activeIndex],
  );

  if (!productDetails) {
    return (
      <>
        <title>No Products Found - Tekzo</title>
        <Banner image={"/all-product-banner.webp"} title={"not found"} />
        <NoProductFound></NoProductFound>
      </>
    );
  }

  // if (!selectedVariant) {
  //   return <Loader />;
  // }

  return (
    <div className="">
      <Banner
        image={productDetails?.brand?.shop_banner || "/all-product-banner.webp"}
        title={productDetails?.brand?.name}
        logo={productDetails?.brand?.primary_logo}
      />

      <div className="my-rounded-t  bg-white  lg:bg-[#E7E9EB] mt-3 lg:mt-5">
        <div className="my-rounded  bg-[#E7E9EB] lg:bg-dark pb-4 lg:pb-0">
          <div className="bg-dark my-rounded-t p-4  lg:p-8 ">
            <Breadcrumbs product={productDetails} from={"productDetails"} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:pb-5">
            {/* LEFT SIDE: Product Info */}
            <div className=" bg-dark px-4 lg:px-8  space-y-3 lg:space-y-4 order-2 lg:order-1 my-rounded-b">
              <h1 className="text-3xl text-gray-800">
                {productDetails?.product_name}
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed">
                {productDetails?.headline}
              </p>
              <div className="flex items-center justify-between lg:justify-start lg:gap-4 text-sm mt-4 *:whitespace-nowrap text-gray-500">
                {/* SKU Section */}
                <p>
                  <span className="font-semibold text-gray-700">SKU:</span>{" "}
                  {selectedVariant?.sku || "N/A"}
                </p>

                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>

                {/* Status Section */}
                <p>
                  <span className="font-semibold text-gray-700">Status:</span>{" "}
                  <span
                    className={`font-bold ${selectedVariant?.stock ? "text-green-600" : "text-red-500"}`}
                  >
                    {selectedVariant?.stock ? "Available" : "Out of Stock"}
                  </span>
                </p>
              </div>
              <div className="lg:hidden  flex items-center justify-between  lg:gap-4  text-[10px] lg:text-sm *:whitespace-nowrap text-gray-500">
                <button
                  onClick={handleAddToCompare}
                  className=" flex gap-1 items-center  px-3 py-1 rounded-xl cursor-pointer"
                >
                  <span className="font-semibold text-gray-700">
                    {compareAdded ? "Added!" : "Compare"}
                  </span>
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
                    {selectedVariant?.attribute?.color}
                  </span>
                </div>
                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>
                {/* Status Section */}
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
                  <PreFetchLink
                    prefetch={false}
                    href={`/brands/${productDetails?.brand?.slug}`}
                  >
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
                selectedVariant={selectedVariant}
                quantity={quantity}
                setQuantity={setQuantity}
                careAmount={selectedTekzoCare?.amount || 0}
                hasCare={Boolean(selectedTekzoCare?.care_id)}
              />
              {/* variant for small screen */}
              <div
                ref={variantContainerRef}
                className="lg:hidden bg-black/5 z-10 rounded-xl p-3 flex flex-col gap-1.5 overflow-y-auto max-h-[250px] lg:h-auto"
              >
                {sortVariantsByStorage(
                  availableVariants.filter(
                    (v) => v.attribute?.id === currentActiveColorId,
                  ),
                ).map((item) => {
                  const isSelected = selectedVariant?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      data-id={item.id}
                      onClick={() => handleVariantClick(item)}
                      className={`flex items-center justify-center text-center p-3 text-xs font-medium rounded-lg transition-all cursor-pointer break-all whitespace-normal overflow-hidden border border-secondary shrink-0
                    ${isSelected ? "bg-secondary" : "bg-transparent text-gray-800"}`}
                    >
                      <div className="flex gap-1 w-full">
                        {" "}
                        {/* Added w-full here to ensure inner content spreads correctly */}
                        <div className="w-[20%] p-0.5 flex bg-[#D9D9D9] rounded-md">
                          <Image
                            src={item?.attribute?.image}
                            alt="variant image"
                            width={300}
                            height={300}
                            className="object-cover"
                          />
                        </div>
                        <div className="w-[80%] grid grid-cols-2 gap-1 content-center">
                          {item?.attribute_values.map((i) => (
                            <span
                              key={i.id}
                              className="bg-[#D9D9D9] py-1 px-1.5 rounded-md whitespace-nowrap flex justify-center items-center"
                            >
                              <span>{i?.value}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Discount Section */}
              <Coupon productDetails={productDetails}></Coupon>
              <div className="lg:hidden">
                <GiftForUser
                  productDetails={productDetails}
                  onGiftSelect={setSelectedGiftId}
                ></GiftForUser>
              </div>
              <div className="hidden lg:block">
                <GiftForUser
                  productDetails={productDetails}
                  onGiftSelect={setSelectedGiftId}
                ></GiftForUser>
              </div>
              {/* Action Buttons */}
              {selectedVariant?.stock ? (
                <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 ">
                  <button
                    onClick={handleBuyNow}
                    disabled={buyingNow}
                    className="bg-gradient-to-r from-[#f79904] to-secondary text-white py-2.5 lg:py-4 2xl:py-7 rounded-[20px] font-semibold lg:font-bold transition-all active:translate-y-0.5 cursor-pointer disabled:opacity-70"
                  >
                    {buyingNow ? "Processing..." : "Buy Now"}
                  </button>
                  {/* 
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart || isAdded}
                    className="relative p-[1.5px] rounded-[20px] gradient overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70"
                  >
                    <div className="bg-white rounded-[20px] w-full h-full py-2.5 lg:py-4 flex justify-center items-center relative">
                      <span className="font-semibold lg:font-bold bg-clip-text text-transparent gradient">
                        {addingToCart
                          ? "Adding..."
                          : isAdded
                            ? "Added!"
                            : "Add to Bag"}
                      </span>
                    </div>
                  </button>
                   */}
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
                <div className="mb-4 hidden lg:block">
                  <button
                    disabled
                    className="w-full bg-gray-300 text-gray-600 py-2.5 lg:py-4 2xl:py-7 rounded-xl lg:rounded-[20px] font-bold cursor-not-allowed"
                  >
                    Out of Stock
                  </button>
                </div>
              )}
            </div>

            {/* PHOTO GALLERY FOR MOBILE*/}
            <div className="relative overflow-hidden bg-dark  flex flex-col items-center justify-center order-1 lg:order-2 ">
              {/* warranty badge */}
              {productDetails?.official_warranty && (
                <Image
                  src={"/official_warranty.svg"}
                  alt="warranty logo"
                  width={120}
                  height={120}
                  className="w-15 lg:w-[100px] 2xl:w-[120px] absolute top-0 right-4 lg:top-4 lg:right-4 2xl:top-10 2xl:right-8  z-10"
                />
              )}
              <div className="relative w-full aspect-square p-2 mt-4 lg:mt-0 xl:p-10 2xl:p-15 ">
                <div
                  className={`${styles.imageContainer} relative w-full h-full `}
                >
                  <Image
                    src={
                      productDetails?.images?.[
                        activeIndex
                      ]?.image_path.includes(
                        "https://d2c2zgda4zwbg9.cloudfront.net/",
                      )
                        ? productDetails?.images?.[activeIndex]?.image_path
                        : "/placeholder.jpg"
                    }
                    alt={productDetails.product_name}
                    width={1000}
                    height={1000}
                    priority
                    className="w-full h-full object-contain"
                  />
                  <div className={styles.lightSweep}></div>
                </div>
              </div>
              <div className="w-full max-w-full mt-10 lg:mt-0 overflow-x-auto pb-4 scroll-smooth px-4 ">
                {/* Inner wrapper forces natural centering via mx-auto, but allows fluid scrolling */}
                <div className="flex justify-center gap-2 flex-nowrap w-max mx-auto">
                  {productDetails?.images?.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`w-16 h-16 flex-shrink-0 rounded-lg p-1.5 cursor-pointer transition-all border ${activeIndex === i ? "border-gray-800 shadow-sm" : "border-gray-100"}`}
                      title={item?.attribute?.color}
                    >
                      <Image
                        src={
                          item?.image_path?.includes(
                            "https://d2c2zgda4zwbg9.cloudfront.net/",
                          )
                            ? item.image_path
                            : "/placeholder.jpg"
                        }
                        alt="product"
                        width={64}
                        height={64}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: VARIANTS */}
            <div className="order-3 flex flex-col gap-3 pt-4 lg:pt-0 px-4 lg:px-8 lg:bg-dark rounded-br-[40px]">
              <ShareDetails
                selectedVariant={selectedVariant}
                quantity={quantity}
              />
              <div className="hidden lg:flex items-center justify-between  lg:gap-4  text-[10px] sm:text-xs 2xl:text-sm *:whitespace-nowrap text-gray-500">
                <button
                  onClick={handleAddToCompare}
                  className="flex gap-1 items-center  px-3 py-1 rounded-xl cursor-pointer"
                >
                  <span className="font-semibold text-gray-700">
                    {compareAdded ? "Added!" : "Compare"}
                  </span>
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
                    {selectedVariant?.attribute?.color}
                  </span>
                </p>
                {/* Vertical Bar */}
                <div className="w-[1px] h-6 bg-gray-300 mx-1 lg:mx-0"></div>
                {/* Status Section */}
                <div className="flex gap-2 items-center">
                  <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
                  <Link
                    prefetch={false}
                    href={`/brands/${productDetails?.brand?.slug}`}
                    className="inline-block"
                  >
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
              {/* variants for desktop */}
              <div
                ref={variantContainerDesktopRef}
                className=" flex-1  bg-[#E7E9EB] z-10 rounded-xl lg:rounded-2xl max-h-[180px] p-3  hidden lg:grid grid-cols-2 items-start content-start gap-1.5 overflow-y-auto"
              >
                {sortVariantsByStorage(
                  availableVariants.filter(
                    (v) => v.attribute?.id === currentActiveColorId,
                  ),
                ).map((item) => (
                  <div
                    key={item.id}
                    data-id={item.id}
                    onClick={() => handleVariantClick(item)}
                    className={`flex items-center justify-between text-center  text-[10px] font-medium p-1.5 rounded-lg  transition-all cursor-pointer break-all border border-secondary
                      ${selectedVariant?.id === item.id ? "bg-secondary " : "bg-transparent   text-gray-800 "}`}
                  >
                    {/* <span className="w-full px-1">{item?.attribute_value}</span> */}
                    <div className="flex gap-1">
                      <div className="w-12 p-0.5 flex justify-center items-center bg-[#D9D9D9] rounded-md">
                        <Image
                          src={item?.attribute?.image}
                          alt="variant image"
                          width={300}
                          height={300}
                          className=""
                        ></Image>
                      </div>
                      <div className="flex gap-1 flex-wrap ">
                        {item?.attribute_values.map((i) => (
                          <span
                            key={i.id}
                            className="bg-[#D9D9D9] py-1 px-1.5 rounded-md whitespace-nowrap flex-1/3 "
                          >
                            <span>{i?.value}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="lg:hidden flex items-center gap-3  rounded-2xl self-start lg:self-center  whitespace-nowrap">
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

                <div className="flex items-baseline gap-2 ">
                  <span className="text-lg font-bold text-gray-900">
                    {productDetails?.avg_rating}
                  </span>
                  <span className="text-xs font-medium text-indigo-400 font-sans">
                    ({productDetails?.total_review} customers reviews)
                  </span>
                </div>
              </div>
              {productDetails?.short_description && (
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
              )}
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
                      {productDetails?.total_visit} peoples are viewing this
                      product
                    </span>
                  </div>

                  {/* Shipping Details Component - Took perfect 50% width */}
                  <div className="w-[50%] ">
                    <ShippingDetails />
                  </div>
                </div>
                <TekzoCareCard
                  careData={productDetails?.cares}
                  selectedVariant={selectedVariant}
                  selectedCare={selectedTekzoCare}
                  onCareSelect={setSelectedTekzoCare}
                ></TekzoCareCard>
                <ProductBenefits
                  productDetails={productDetails}
                  product={selectedVariant}
                ></ProductBenefits>
                <button className="lg:hidden bg-white w-full rounded-xl py-3 text-secondary font-semibold text-sm">
                  Discount Amount: {selectedVariant?.discount_amount || 0}৳
                </button>

                <div className="lg:hidden inline-flex items-center justify-between w-full bg-white select-none rounded-xl py-3 px-10 text-sm">
                  <button
                    type="button"
                    onClick={handleDecrement}
                    className="flex items-center justify-center rounded-full text-black hover:bg-[#E1E1E6] active:scale-95 transition-all"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  </button>

                  <span className="font-semibold text-blue-500 text-center">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={handleIncrement}
                    className="flex items-center justify-center text-black hover:bg-[#E1E1E6] active:scale-95 transition-all"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
                {/* buy now button */}
                {selectedVariant?.stock ? (
                  <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4 lg:p-8">
                    <button
                      onClick={handleBuyNow}
                      disabled={buyingNow}
                      className="bg-gradient-to-r from-[#f79904] to-secondary text-white py-3 text-sm font-semibold transition-all active:translate-y-0.5 rounded-xl flex items-center justify-center disabled:opacity-70"
                    >
                      {buyingNow ? "Processing..." : "Buy Now"}
                    </button>

                    <button
                      onClick={handleAddToCart}
                      disabled={addingToCart || isAdded}
                      className="relative p-[1.5px] rounded-xl gradient overflow-hidden transition-all active:translate-y-0.5 w-full group disabled:opacity-70 flex"
                    >
                      <div className="bg-white rounded-[11px] w-full py-3 flex justify-center items-center relative">
                        <span className="font-semibold text-sm bg-clip-text text-transparent gradient">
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
                  <div className="lg:hidden">
                    <button
                      disabled
                      className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-semibold text-sm cursor-not-allowed flex items-center justify-center"
                    >
                      Out of Stock
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="">
        <DynamicPills productDetails={productDetails} />
      </div>

      <RelatedProducts relatedProductsData={relatedProductsData} />
    </div>
  );
}
