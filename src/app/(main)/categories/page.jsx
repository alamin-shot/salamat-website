import {Suspense} from "react";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import CategoryList from "@/Components/Categories/CategoryList";
import CategorySkeleton from "@/Components/Skeleton/CategorySkeleton";
import fetchAPI from "@/utils/fetchAPI";

export const revalidate = 3600;

// ─── Dynamic Metadata ─────────────────────────────────────
export async function generateMetadata() {
    const result = await fetchAPI("/category-products");
    const seo = result?.data?.seoData;


    const title = seo?.title || "Categories";
    const description = seo?.description ? seo.description : "";
    const keywords = seo?.tags ? seo.tags.split(",").map(t => t.trim()) : [];
    const canonical = seo?.canonical || "/categories";
    const ogImage = seo?.logo || "/all-product-banner.webp";
    const siteName = seo?.siteName || "Tekzo";

    return {
        title,
        description,
        keywords,
        alternates: {canonical},
        openGraph: {
            title,
            description,
            url: canonical,
            siteName,
            type: "website",
            locale: "en_US",
            images: [{url: ogImage, width: 1200, height: 630, alt: title}],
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
const Categories = async () => {
    const result = await fetchAPI("/category-products");
    const seoData = result?.data?.seoData;
    return (
        <div>
             <Banner
                image={seoData?.banner || "/all-product-banner.webp"}
                title={seoData?.title || "categories"}
            />
            <main className="container">
                <Breadcrumbs/>
                <Suspense fallback={<CategorySkeleton sections={3} cardsPerSection={4}/>}>
                    <CategoryList/>
                </Suspense>
            </main>
        </div>
    );
};

export default Categories;