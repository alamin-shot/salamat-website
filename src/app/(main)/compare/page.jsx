import { buildMetadata } from "@/utils/buildMetadata";
import fetchAPI from "@/utils/fetchAPI";
import ProductComparisonHero from "@/Components/Comparison/ProductComparisonHero";

async function getSeoData() {
  try {
    const result = await fetchAPI("/seos/compare");
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Order Tracking Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();
  return buildMetadata(seo, "compare", "/all-product-banner.webp");
}

export default async function Compare() {
  const seoData = await getSeoData();
  return <ProductComparisonHero seoData={seoData}/>;
}