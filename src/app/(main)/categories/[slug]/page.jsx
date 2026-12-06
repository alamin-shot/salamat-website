import { Suspense, cache } from "react";
import fetchAPI from "@/utils/fetchAPI";
import Banner from "@/Components/ReuseableComponent/Banner";
import SingleCategory from "@/Components/Home/Categories/CategoryDetails/SingleCategory";
import CategoryPageSkeleton from "@/Components/Skeleton/CategoryPageSkeleton";
import BrandDescription from "@/Components/Brands/BrandDescription";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";

export const revalidate = 3600;

const getCategoryData = cache(async (slug, brand) => {
  try {
    const url = brand
      ? `/category/${slug}/products?brand=${brand}`
      : `/category/${slug}/products`;

    const result = await fetchAPI(url);
    return result?.data || null;
  } catch (err) {
    console.error("Category Fetch Error:", err);
    return null;
  }
});

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getCategoryData(slug);
  const seo = data?.seoData;

  const title = seo?.title;
  const description = seo?.description ?? "";
  const keywords = seo?.tags ? seo.tags.split(",").map((t) => t.trim()) : [];
  const canonical = seo?.canonical;
  const ogImage = seo?.logo || data?.banner || "/all-product-banner.webp";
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
export default async function CategoryPage({ params, searchParams }) {
  const resolvedSearchParams = await searchParams;
  const resolvedParams = await params;

  return (
    <Suspense
      key={JSON.stringify(resolvedSearchParams)}
      fallback={<CategoryPageSkeleton count={8} />}
    >
      <CategoryContent
        params={resolvedParams}
        searchParams={resolvedSearchParams}
      />
    </Suspense>
  );
}

async function CategoryContent({ params, searchParams }) {
  const { slug } = params; // already resolved, no await needed
  const { brand } = searchParams; // already resolved, no await needed

  const product = await getCategoryData(slug, brand);

  return (
    <div>
      <Banner
        image={product?.banner || "/all-product-banner.webp"}
        title={product?.name || "no product found"}
      />
      {product ? (
        <>
          <SingleCategory
            fromCategory={"fromCategory"}
            product={product}
            activeBrand={brand}
          />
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
