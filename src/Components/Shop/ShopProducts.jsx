import React from "react";
import Card from "../ReuseableComponent/Card";
import CardMain from "../ReuseableComponent/CardMain";

const ShopProducts = ({ shopProducts }) => {
  return (
    <div className="">
      <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
        {shopProducts?.data?.map((product) => (
          <CardMain
            key={product.id}
            product={product}
            name={product?.product_name}
            category={product?.category?.name}
            categoryLink={product?.category?.slug?.toLowerCase()}
            badge={product?.product_badge}
            currentPrice={product?.final_price}
            originalPrice={product?.regular_price}
            discount={product?.discount_amount}
            discountPercentage={product?.discount_label}
            discountAmount={product?.discount_amount}
            rating={product?.rating}
            image={product?.product_image}
            link={product?.slug}
            isStock={product?.is_stock}
          ></CardMain>
        ))}
      </div>
    </div>
  );
};

export default ShopProducts;
