import Banner from "@/Components/ReuseableComponent/Banner";
import Image from "next/image";
import fetchAPI from "@/utils/fetchAPI";
import { buildMetadata } from "@/utils/buildMetadata";

async function getSeoData() {
  try {
    const result = await fetchAPI("/seos/how-to-claim");
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("How to Active Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const seo = await getSeoData();
  return buildMetadata(seo, "how-to-claim", "/loginPage/contact-about-bg.webp");
}

export default async function HowToClaim() {

  const seoData = await getSeoData();

  return (
    <div className="min-h-screen ">
      <Banner image={seoData?.banner || "/loginPage/contact-about-bg.webp"} title={seoData?.title || "How to Claim"} />

      <div className="lg:px-20 py-10">
        {/* Header */}
        <h1 className="text-2xl md:text-4xl  text-center text-gray-800 mb-8">How To Claim Your Warranty</h1>

        <div className="flex flex-col lg:flex-row gap-5 lg:gap-0  lg:*:w-[50%]">
          <Image src="/claim/Claim1.jpg" alt="claim instruction" className="w-full " width={4000} height={3000}></Image>
          <Image src="/claim/Claim2.jpg" alt="claim instruction" className="w-full " width={4000} height={3000}></Image>
        </div>
      </div>
    </div>
  );
}
