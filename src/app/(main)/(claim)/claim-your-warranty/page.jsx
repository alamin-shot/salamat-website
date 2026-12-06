import { buildMetadata } from "@/utils/buildMetadata";
import fetchAPI from "@/utils/fetchAPI";
import ClaimWarranty from "@/Components/Claim/ClaimWarranty";

async function getSeoData() {
  try {
    const result = await fetchAPI("/seos/claim-your-warranty");
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Order Tracking Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();
  return buildMetadata(seo, 'claim-your-warranty', "/loginPage/contact-about-bg.webp");
}

export default async function Page() {
  const seoData = await getSeoData();
  return <ClaimWarranty seoData={seoData}/>;
}


