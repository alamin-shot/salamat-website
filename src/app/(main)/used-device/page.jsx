import fetchAPI from "@/utils/fetchAPI";
import UsedDeviceClient from "@/Components/UsedDevice/UsedDeviceClient";
import BrandDescription from "@/Components/Brands/BrandDescription";

// Fetch products with pagination and brand filter
async function getUsedDevices(page = 1, brand = null) {
  try {
    const query = new URLSearchParams();
    query.set("page", page);
    if (brand) {
      query.set("brand", brand);
    }

    const result = await fetchAPI(`/pre-owneds?${query.toString()}`);
    return result?.data || { pre_owneds: [], seoData: null, pagination: null };
  } catch (err) {
    console.error("Fetch Error:", err);
    return { pre_owneds: [], seoData: null, pagination: null };
  }
}

// Dynamic SEO Metadata
export async function generateMetadata() {
  const result = await getUsedDevices(1);
  const seo = result?.seoData;

  const title = seo?.title || "Used Devices";
  const description = seo?.description ? seo.description : "";
  const keywords = seo?.tags ? seo.tags.split(",").map((t) => t.trim()) : [];
  const canonical = seo?.canonical || "/used-device";
  const ogImage = seo?.logo || "/all-product-banner.webp";
  const siteName = seo?.siteName || "Tekzo";

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    other: {
      "content-signal": "search=yes,ai-train=no",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// ✅ SSR — fetch on server with pagination and brand filter, pass to client
export default async function Page({ searchParams }) {
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const selectedBrand = params?.brand || null;

  const result = await getUsedDevices(currentPage, selectedBrand);
  const products = result?.pre_owneds ?? [];
  const filterData = result?.brands ?? [];
  const seo = result?.seoData;
  const pagination = result?.pagination;

  return (
    <>
      <UsedDeviceClient
        initialProducts={products}
        seoData={seo}
        pagination={pagination}
        currentPage={currentPage}
        filterData={filterData}
        selectedBrand={selectedBrand}
      />

      <BrandDescription description={seo?.long_description}></BrandDescription>
    </>
  );
}
