import SectionHeading from "@/Components/ReuseableComponent/SectionHeading";
import Image from "next/image";
import CardMain from "../ReuseableComponent/CardMain";
import fetchAPI from "@/utils/fetchAPI";

async function getCatProducts() {
  try {
    const result = await fetchAPI("/category-products");
    if (result?.data) {
      return {
        categories: result.data.categories || [],
        seoData: result.data.seoData || {},
      };
    }
    if (Array.isArray(result)) return { categories: result, seoData: {} };
    return { categories: [], seoData: {} };
  } catch (err) {
    console.error("categories Fetch Error:", error);
    return { categories: [], seoData: {} };
  }
}

const CategoryList = async () => {
  const { categories, seoData } = await getCatProducts();

  if (!categories.length) {
    return (
      <p className="text-center text-gray-500 py-10">No categories found</p>
    );
  }

  const midPoint = Math.ceil(categories.length / 2);
  const firstHalf = categories.slice(0, midPoint);
  const secondHalf = categories.slice(midPoint);

  return (
    <>
      {firstHalf.map((item, index) => (
        <div key={item.id} className={`${index > 0 ? "my-my" : ""}`}>
          <SectionHeading
            title={item?.title}
            link={`/categories/${item?.slug?.toLowerCase()}`}
            logo={item?.logo}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
            {item.products.map((product) => (
              <CardMain
                key={product.id}
                product={product}
                discountPrice={product?.discount_amount}
                currentPrice={product?.final_price}
                originalPrice={product?.regular_price}
                discount={product?.discount}
                discountPercentage={product?.discount_label}
                rating={product?.rating}
                image={product?.product_image}
                link={product?.slug}
                name={product?.name}
                category={product?.category}
                discountAmount={product?.price}
                isStock={product?.is_stock}
                from={"categories"}
                categoryPageName={product?.brand?.name}
                categoryPageLink={product?.brand?.slug}
              />
            ))}
          </div>
        </div>
      ))}

      {seoData?.info_banner && (
        <div className="w-full h-30 lg:h-50 xl:h-60 my-4 lg:my-6 xl:my-8  overflow-hidden col-span-4">
          <Image
            src={seoData.info_banner}
            alt={seoData?.title || "Brand Banner"}
            width={4000}
            height={3000}
            className="w-full h-full object-cover rounded-2xl lg:rounded-3xl"
          />
        </div>
      )}

      {secondHalf.map((item, index) => (
        <div key={item.id} className={`${index > 0 ? "my-my" : ""}`}>
          <SectionHeading
            title={item?.title}
            link={`/categories/${item?.slug?.toLowerCase()}`}
            logo={item?.logo}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
            {item.products.map((product) => (
              <CardMain
                key={product.id}
                product={product}
                discountPrice={product?.discount_amount}
                currentPrice={product?.final_price}
                originalPrice={product?.regular_price}
                discount={product?.discount}
                discountPercentage={product?.discount_label}
                rating={product?.rating}
                image={product?.product_image}
                link={product?.slug}
                name={product?.name}
                category={product?.category}
                discountAmount={product?.price}
                isStock={product?.is_stock}
                from={"categories"}
                categoryPageName={product?.brand?.name}
                categoryPageLink={product?.brand?.slug}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default CategoryList;
