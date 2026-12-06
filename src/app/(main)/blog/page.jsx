import News from "@/Components/news/News";
import Banner from "@/Components/ReuseableComponent/Banner";
import fetchAPI from "@/utils/fetchAPI";

async function getNewsData() {
  try {
    const result = await fetchAPI("/blogs");

    if (result?.data) return result.data;

    return null;
  } catch (err) {
    console.error("Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata() {
  const data = await getNewsData();
  const seo = data?.seoData;

  const title = seo?.title ?? "";
  const description = seo?.description ?? "";
  const keywords = seo?.tags ? seo.tags.split(",").map((t) => t.trim()) : [];
  const canonical = seo?.canonical;
  const ogImage = seo?.ogImage || "/loginPage/contact-about-bg.webp";
  const siteName = seo?.siteName;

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

const NewsPage = async () => {
  const data = await getNewsData();
  const newsData = data?.news ?? [];
  const seoData = data?.seoData ?? {};

  return (
    <div>
      <Banner image={seoData?.banner || "/all-product-banner.webp"} title={seoData?.title || "Blog"} />
      <News newsData={newsData} />
    </div>
  );
};

export default NewsPage;
