import React, { Suspense } from "react";
import "./page.module.css";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Filter from "@/Components/Shop/Filter";
import ShopProducts from "@/Components/Shop/ShopProducts";
import fetchAPI from "@/utils/fetchAPI";
import Loader from "@/Components/Loader/Loader";
import Pagination from "@/Components/Shop/Pagination";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";

async function getShopProducts(params) {
  try {
    const query = new URLSearchParams();

    if (params.page) query.set("page", params.page);
    if (params.min_price) query.set("min_price", params.min_price);
    if (params.max_price) query.set("max_price", params.max_price);
    if (params.sort_by) query.set("sort_by", params.sort_by);
    if (params.brand) query.set("brand", params.brand);
    if (params.stock) query.set("stock", params.stock);

    const result = await fetchAPI(`/shops?${query.toString()}`);

    return result?.data || { products: [], seoData: null };
  } catch (err) {
    return { products: [], seoData: null };
  }
}

export async function generateMetadata() {
  const data = await getShopProducts({ page: 1 });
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
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    // Other ai train and search stop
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

const Shop = async ({ searchParams }) => {
  const params = await searchParams;

  const shopProducts = await getShopProducts({
    page: params?.page || 1,
    min_price: params?.min_price || null,
    max_price: params?.max_price || null,
    sort_by: params?.sort_by || null,
    brand: params?.brand || null,
    stock: params?.stock || null,
  });

  const currentPage = Number(params?.page) || 1;

  return (
    <div>
      <div className="overflow-visible">
        <Banner
          image={shopProducts?.seoData?.banner || "/all-product-banner.webp"}
          title={shopProducts?.seoData?.title || "Shop"}
        />
      </div>
      <main>
        <Breadcrumbs />
        <Suspense key={currentPage} fallback={<Loader />}>
          {/* ✅ pass current filter values so UI stays in sync */}
          <Filter
            currentFilters={{
              min_price: params?.min_price || "",
              max_price: params?.max_price || "",
              sort_by: params?.sort_by || "",
              brand: params?.brand || "",
              stock: params?.stock || "",
            }}
          />
          {shopProducts?.products?.data?.length > 0 ? (
            <ShopProducts shopProducts={shopProducts.products} />
          ) : (
            <>
              <title>No Products Found - Tekzo</title>

              <NoProductFound />
            </>
          )}
          <Pagination
            shopProducts={shopProducts.products}
            currentPage={currentPage}
          />
        </Suspense>
      </main>
    </div>
  );
};

export default Shop;
