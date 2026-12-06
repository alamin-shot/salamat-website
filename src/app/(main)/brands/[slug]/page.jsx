import { Suspense, cache } from "react";
import fetchAPI from "@/utils/fetchAPI";
import Banner from "@/Components/ReuseableComponent/Banner";
import SingleCategory from "@/Components/Home/Categories/CategoryDetails/SingleCategory";
import CategoryPageSkeleton from "@/Components/Skeleton/CategoryPageSkeleton";
import BrandDescription from "@/Components/Brands/BrandDescription";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";

export const revalidate = 3600;

const getBrandData = cache(async (slug, category) => {
  try {
    const url = category
      ? `/brand/${slug}/products?category=${category}`
      : `/brand/${slug}/products`;

    const result = await fetchAPI(url);
    return result?.data || null;
  } catch (err) {
    console.error("Brand Fetch Error:", err);
    return null;
  }
});

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getBrandData(slug);
  const seo = data?.seoData;

  const title = seo?.title;
  const description = seo?.description ?? "";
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

// ─── Page Component ───────────────────────────────────────
// page.js (or wherever your BrandPage is)

export default async function BrandPage({ params, searchParams }) {
  // Await params and searchParams in Next.js 15
  const { slug } = await params;
  const { category } = await searchParams;

  return (
    <Suspense fallback={<CategoryPageSkeleton count={8} />} key={category}>
      <BrandContent slug={slug} category={category} />
    </Suspense>
  );
}

async function BrandContent({ slug, category }) {
  // Pass the category to your data fetcher
  const product = await getBrandData(slug, category);

  return (
    <div>
      <Banner
        image={product?.banner || "/all-product-banner.webp"}
        title={product?.name || "product not found"}
      />
      {product ? (
        <>
          <SingleCategory product={product} activeCategory={category} />
          <BrandDescription
            description={product?.description}
          ></BrandDescription>
        </>
      ) : (
        <>
          <title>No Products Found - Tekzo</title>
          <NoProductFound></NoProductFound>
        </>
      )}
    </div>
  );
}
