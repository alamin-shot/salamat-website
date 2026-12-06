import Banner from "@/Components/ReuseableComponent/Banner";
import TekzoFAQ from "./TekzoFAQ";
import fetchAPI from "@/utils/fetchAPI";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";

async function getFAQData() {
  try {
    const result = await fetchAPI("/faqs");
    if (result?.data) {
      return {
        faqs: (result.data.faqs || []).flat().filter(Boolean),
        seoData: result.data.seoData || {},
      };
    }
    return { faqs: [], seoData: {} };
  } catch (err) {
    console.error("FAQ Fetch Error:", err);
    return { faqs: [], seoData: {} };
  }
}

export async function generateMetadata() {
  const { seoData } = await getFAQData();
  return {
    title: seoData?.title || "FAQ | TEKZO",
    description: seoData?.description || "",
    keywords: seoData?.tags ? seoData.tags.split(",").map((t) => t.trim()) : [],
    openGraph: {
      title: seoData?.title || "FAQ | TEKZO",
      description: seoData?.description || "",
      url: `${seoData?.canonicalUrl || ""}/faq`,
      siteName: seoData?.siteName || "Tekzo",
      images: [
        {
          url: seoData?.ogImage || "/all-product-banner.webp",
          width: 1200,
          height: 630,
          alt: seoData?.title || "FAQ",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seoData?.title || "FAQ | TEKZO",
      description: seoData?.description || "",
      images: [seoData?.ogImage || "/all-product-banner.webp"],
    },
    alternates: {
      canonical: `${seoData?.canonicalUrl || ""}/faq`,
    },
  };
}

export default async function FAQPage() {
  const { faqs, seoData } = await getFAQData();

  return (
    <div>
      <Banner
        image={seoData?.banner || "/loginPage/contact-about-bg.webp"}
        title={seoData?.title || "FAQ"}
      />
      <div className="container">
        <Breadcrumbs />
        <TekzoFAQ faqs={faqs} />
      </div>
    </div>
  );
}
