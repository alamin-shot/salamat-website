import Link from "next/link";
import Section from "../../ReuseableComponent/Section";
import fetchAPI from "@/utils/fetchAPI";
import FlashSaleCountdown from "./FlashSaleCountdown";
import FlashSaleSliders from "./FlashSaleSliders";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

// fetch flash sale products and countdown data
async function getProductsData() {
  try {
    const result = await fetchAPI("/flash-sales");
    if (result?.data?.products) return result.data?.products;
    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

// fetch countdown data (offer end time)
async function getCountdownData() {
  try {
    const result = await fetchAPI("/flash-sales");
    if (result?.data?.offer?.end_at) {
      return result.data.offer.end_at;
    }
    return null;
  } catch (err) {
    console.error("Fetch Error:", err);
    return null;
  }
}

const FlashSale = async ({ slidersData }) => {
  const products = await getProductsData();

  if (!products?.length) {
    return null;
  }
  const endAt = await getCountdownData();

  console.log("flash sale product:--", products);

  return (
    <div className="mt-2 lg:mt-3 ">
      <Section>
        <div
          style={{
            backgroundImage: `url(${slidersData?.flashSellBanner?.image})`,
          }}
          className="bg-cover bg-center my-rounded overflow-hidden min-h-[160px] lg:min-h-[220px]"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 md:px-6 py-2 md:py-4  sm:gap-0">
            {/* Left: Flash Sale Title */}

            <div className="flex flex-col lg:flex-row justify-between items-center gap-2 w-full">
              <div className="flex justify-between w-full">
                <h2 className="w-fit text-lg md:text-2xl xl:text-3xl font-medium capitalize bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#e96c27] bg-clip-text text-transparent">
                  {slidersData?.flashSellBanner?.heading}
                </h2>
                <div className="gradient rounded-full p-[1] md:p-0.5 group lg:hidden">
                  <PreFetchLink
                    href={"/flash-sale"}
                    className="text-sm rounded-full  py-1 md:py-2  px-2 md:px-4 bg-white flex gap-2 items-center group-hover:text-secondary duration-200"
                  >
                    See All{" "}
                    <MdOutlineKeyboardArrowRight className=" bg-black text-white text-lg rounded-full group-hover:bg-secondary duration-200" />{" "}
                  </PreFetchLink>
                </div>
              </div>

              <div className="flex items-center gap-3 md:gap-6 shrink-0 pb-3">
                {/* Offer Ending Label & Countdown */}
                <div className="flex flex-col items-center">
                  <div className="hidden md:block">
                    <p className="text-[10px] font-semibold text-gray-700 uppercase tracking-wide leading-tight">
                      OFFER ENDING IN:
                    </p>
                  </div>
                  <FlashSaleCountdown endAt={endAt} />
                </div>

                {/* SEE ALL Button */}
                <div className="gradient rounded-full p-[1] md:p-0.5 group hidden lg:block">
                  <PreFetchLink
                    href={"/flash-sale"}
                    className="text-sm rounded-full  py-1 md:py-2  px-2 md:px-4 bg-white flex gap-2 items-center group-hover:text-secondary duration-200"
                  >
                    See All{" "}
                    <MdOutlineKeyboardArrowRight className=" bg-black text-white text-lg rounded-full group-hover:bg-secondary duration-200" />{" "}
                  </PreFetchLink>
                </div>
              </div>
            </div>

            {/* Right: Countdown + SEE ALL */}
          </div>

          {/* Products Grid */}
          <div className="px-2 md:px-4 lg:px-6 pb-6 md:pb-6">
            <FlashSaleSliders products={products} />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default FlashSale;
