"use client";

import Image from "next/image";
import { SwiperSlide } from "swiper/react";
import SwiperSlider4 from "../../ReuseableComponent/Swiper/SwiperSlider4";
import CardMain from "@/Components/ReuseableComponent/CardMain";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import SwiperSlider44 from "@/Components/ReuseableComponent/Swiper/SwiperSlider44";

const FeatureProducts = ({ slidersData, products }) => {
  const homePageLargeBannerImage = slidersData.homePageLargeBanner;

  return (
    <div className="mt-4 lg:mt-6 xl:mt-8 overflow-x-clip">
      <SwiperSlider4>
        {products.slice(0, 4).map((product) => (
          <SwiperSlide key={product.id}>
            <CardMain
              name={product?.product_name}
              product={product}
              category={product?.category?.name}
              categoryLink={product?.category?.slug?.toLowerCase()}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              discountAmount={product?.discount_amount}
              rating={product?.rating}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
            />
          </SwiperSlide>
        ))}
      </SwiperSlider4>

      <PreFetchLink
        href={homePageLargeBannerImage.url || "/"}
        className="inline-block w-full my-4 lg:my-6 xl:my-8 overflow-x-clip"
      >
        <Image
          src={homePageLargeBannerImage?.image || "/"}
          alt={homePageLargeBannerImage?.banner_feature || "home page banner"}
          className="w-full h-25 xl:h-50 object-cover rounded-2xl lg:rounded-3xl"
          width={1200}
          height={3000}
          sizes="100vw"
          priority
        />
      </PreFetchLink>
      <SwiperSlider44>
        {products.slice(4, 8).map((product) => (
          <SwiperSlide key={product.id}>
            <CardMain
              name={product?.product_name}
              product={product}
              category={product?.category?.name}
              categoryLink={product?.category?.slug?.toLowerCase()}
              currentPrice={product?.final_price}
              originalPrice={product?.regular_price}
              discountPercentage={product?.discount_label}
              discountAmount={product?.discount_amount}
              rating={product?.rating}
              image={product?.product_image}
              link={product?.slug}
              isStock={product?.is_stock}
            />
          </SwiperSlide>
        ))}
      </SwiperSlider44>
    </div>
  );
};

export default FeatureProducts;
