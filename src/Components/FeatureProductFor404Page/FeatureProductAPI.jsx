import Title from "../ReuseableComponent/Title";
import FeatureProductFor404Page from "./FeatureProductFor404Page";
import fetchAPI from "@/utils/fetchAPI";

async function getProductsData() {
  try {
    const result = await fetchAPI("/featured-products", {
      next: { revalidate: 3600 },
    });

    if (result?.data) {
      return result.data;
    }

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

export default async function FeatureProductAPI() {
  const products = await getProductsData();

  // console.log("Fetched feature products:", products);

  return (
    <div>
      <Title>Trending Products</Title>
      <FeatureProductFor404Page products={products} />
    </div>
  );
}
