import Title from "../../ReuseableComponent/Title";
import FeatureProductsCategory, {
  FeatureProductsCategorySkeleton,
} from "./FeatureProductsCategory";
import FeatureProducts from "./FeatureProducts";
import FeatureProductsCategory2 from "./FeatureProductsCategory2";
import TitleHeading from "../../ReuseableComponent/TitleHeading";
import Section from "../../ReuseableComponent/Section";
import fetchAPI from "@/utils/fetchAPI";
import { Suspense } from "react";

// fetch feature products
async function getProductsData() {
  try {
    const result = await fetchAPI("/featured-products");

    // Probable paths based on common patterns
    if (result?.data) return result.data;

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

const Features = async ({ slidersData, brands }) => {
  const products = await getProductsData();

  return (
    <Section>
      <TitleHeading>
        <Title>Peak Life Cycle On Features Product</Title>
      </TitleHeading>
      <Suspense fallback={<FeatureProductsCategorySkeleton />}>
        <FeatureProductsCategory
          slidersData={slidersData}
        ></FeatureProductsCategory>
      </Suspense>
      <FeatureProducts
        products={products}
        slidersData={slidersData}
      ></FeatureProducts>
      <FeatureProductsCategory2 brands={brands}></FeatureProductsCategory2>
    </Section>
  );
};

export default Features;
