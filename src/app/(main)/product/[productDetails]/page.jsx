// app/products/[productDetails]/page.jsx
import ProductJsonLd from "@/Components/SEO/ProductJsonLd";
import ProductViewTracker from "@/Components/Tracker/ProductViewTracker";
import ProductDetails from "@/Components/ReuseableComponent/ProductDetails/ProductDetails";
import fetchAPI from "@/utils/fetchAPI";
import { cache } from "react";

// export const revalidate = 3600;

const getData = cache(async (slug) => {
  try {
    const result = await fetchAPI(`/product/${slug}`);
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Product Fetch Error:", err);
    return null;
  }
});

const getRelatedProducts = async (slug) => {
  try {
    const result = await fetchAPI(`/related/${slug}/products`, {
      next: { revalidate: 3600 },
    });
    if (result?.data) return result.data;
    return [];
  } catch (err) {
    console.error("Related Products Fetch Error:", err);
    return [];
  }
};

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params }) {
  const { productDetails } = await params;
  const data = await getData(productDetails);
  const seo = data?.seoData;

  const title = seo?.title || data?.product_name;
  const description = seo?.description || "";
  const keywords = seo?.tags ? seo.tags.split(",").map((t) => t.trim()) : [];
  const canonical = seo?.canonical;
  const ogImage = seo?.ogImage || "/all-product-banner.webp";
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

// ─── Page Component ───────────────────────────────────────
const ProductDetailsPage = async ({ params }) => {
  const { productDetails } = await params;

  const [data, relatedProductsData] = await Promise.all([
    getData(productDetails),
    getRelatedProducts(productDetails),
  ]);

  const seo = data?.seoData;

  return (
    <div>
      <ProductJsonLd seo={seo} />

      <ProductViewTracker product={data} />

      <ProductDetails
        productDetails={data}
        relatedProductsData={relatedProductsData}
      />
    </div>
  );
};

export default ProductDetailsPage;
