import Banner from "@/Components/ReuseableComponent/Banner";
import Section from "@/Components/ReuseableComponent/Section";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import Title from "@/Components/ReuseableComponent/Title";
import FlashSaleCountdown from "@/Components/Home/FlashSale/FlashSaleCountdown";
import fetchAPI from "@/utils/fetchAPI";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import { MdFlashOn } from "react-icons/md";
import CardMain from "@/Components/ReuseableComponent/CardMain";

async function getFlashSaleProducts() {
  try {
    const result = await fetchAPI("/flash-sales");
    return result?.data?.products || [];
  } catch (err) {
    console.error("Flash sale fetch error:", err);
    return [];
  }
}

export const metadata = {
  title: "Flash Sale — Limited Time Deals",
  description:
    "Grab the best flash sale deals before they're gone. Limited time offers on top products.",
  openGraph: {
    title: "Flash Sale — Limited Time Deals",
    description:
      "Grab the best flash sale deals before they're gone. Limited time offers on top products.",
    images: [
      {
        url: "/flashsale/flashsale-cover.jpg",
        width: 800,
        height: 600,
        alt: "Flash Sale",
      },
    ],
    type: "website",
    siteName: "Tekzo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flash Sale — Limited Time Deals",
    description:
      "Grab the best flash sale deals before they're gone. Limited time offers on top products.",
    images: [
      {
        url: "/flashsale/flashsale-cover.jpg",
        width: 800,
        height: 600,
        alt: "Flash Sale",
      },
    ],
  },
  alternates: {
    canonical: "https://www.tekzo.com.bd/shop/offer/flash-sale",
  },
};

export default async function FlashSalePage() {
  const products = await getFlashSaleProducts();

  return (
    <div className="bg-gray-50/30 min-h-screen">
      <Banner image="/flashsale/flashsale-cover.jpg" title="Flash Sale" />

      <main>
        <Breadcrumbs />

        <Section>
          <div>
            {/* Page Header */}
            <TitleHeading>
              <div className="flex items-center gap-2">
                <MdFlashOn className="text-2xl md:text-3xl text-[#e96c27]" />
                <Title>Flash Sale</Title>
              </div>

              {/* Countdown */}
              <div className="flex flex-col items-end gap-1">
                <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest hidden sm:block">
                  Offer Ending In:
                </p>
                <FlashSaleCountdown />
              </div>
            </TitleHeading>

            {/* Sub-heading */}
            <p className="text-sm text-gray-500 mb-6 -mt-2">
              Limited time deals — shop now before they&apos;re gone!
            </p>

            {/* Product Grid */}
            {products.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 my-gap my-my">
                {products.map((product) => (
                  <CardMain
                    key={product.id}
                    product={product}
                    name={product?.product_name}
                    category={product?.category?.name}
                    categoryLink={product?.category?.slug?.toLowerCase()}
                    badge={product?.badge}
                    currentPrice={product?.final_price}
                    originalPrice={product?.regular_price}
                    discountPercentage={product?.discount_label}
                    discountAmount={product?.discount_amount}
                    rating={product?.rating}
                    image={product?.product_image}
                    link={product?.slug}
                    isStock={product?.is_stock}
                    productData={product}
                    from={"flash-sale"}
                  />
                ))}
              </div>
            ) : (
              <>
                <title>No Products Found - Tekzo</title>

                <NoProductFound />
              </>
            )}
          </div>
        </Section>
      </main>
    </div>
  );
}
