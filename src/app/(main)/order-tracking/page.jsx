import { buildMetadata } from "@/utils/buildMetadata";
import OrderTracking from "@/Components/OrderTracking/OrderTracking";
import fetchAPI from "@/utils/fetchAPI";

async function getOrderTrackingSeoData() {
  try {
    const result = await fetchAPI("/seos/order-tracking");
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Order Tracking Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getOrderTrackingSeoData();
  return buildMetadata(seo, "order-tracking", "/order-tracking.png");
}

export default async function Page() {
  const seoData = await getOrderTrackingSeoData();
  return <OrderTracking seoData={seoData}/>;
}

