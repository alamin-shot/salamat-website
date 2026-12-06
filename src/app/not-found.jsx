import notFound from "../assets/lottie/not-found.json";
import Banner from "@/Components/ReuseableComponent/Banner";
import FeatureProductAPI from "@/Components/FeatureProductFor404Page/FeatureProductAPI";
import ClientNotFoundContent from "./ClientNotFoundContent";
import FooterPage from "@/Components/Footer/FooterPage";
import fetchAPI from "@/utils/fetchAPI";
import Navbar2 from "@/Components/Navbar/Navbar2";

async function getCompanySetting() {
  try {
    const result = await fetchAPI("/settings");
    if (result?.data) return result.data;
    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

export default async function NotFound() {
  const companySetting = await getCompanySetting();

  return (
    <div className="flex flex-col min-h-screen">
      <title>404 Page Not Found - Tekzo</title>
      <div className="grow p-3 md:px-5 lg:px-7 xl:px-10">
        <Banner
          image={"/all-product-banner.webp"}
          title={"not found page banner image"}
        />
        <ClientNotFoundContent notFoundAnimation={notFound} />
        <FeatureProductAPI />
      </div>
      <FooterPage companySetting={companySetting} />
      <Navbar2></Navbar2>
    </div>
  );
}
