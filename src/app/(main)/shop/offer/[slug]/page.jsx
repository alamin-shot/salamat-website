import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import Card from "@/Components/ReuseableComponent/Card";
import Pagination from "@/Components/Shop/Pagination";
import CountdownTimer from "./CountdownTimer";
import { notFound } from "next/navigation";
import CardMain from "@/Components/ReuseableComponent/CardMain";

async function getOfferWithProducts(slug, page = 1) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/offer/${slug}/products?page=${page}`,
    { next: { revalidate: 60 } },
  );
  if (!res.ok) return null;
  const json = await res.json();
  return json ?? null;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getOfferWithProducts(slug);
  const offer = data?.offer;
  return {
    title: offer?.title ?? "Offer",
    description: offer?.description?.replace(/<[^>]*>/g, "").slice(0, 160),
    openGraph: {
      title: offer?.title ?? "Offer",
      description: offer?.description?.replace(/<[^>]*>/g, "").slice(0, 160),
      images: [
        {
          url: offer?.banner,
          width: 800,
          height: 600,
          alt: offer?.title,
        },
      ],
      type: "website",
      siteName: "Tekzo",
    },
    twitter: {
      card: "summary_large_image",
      title: offer?.title ?? "Offer",
      description: offer?.description?.replace(/<[^>]*>/g, "").slice(0, 160),
      images: [
        {
          url: offer?.banner,
          width: 800,
          height: 600,
          alt: offer?.title,
        },
      ],
    },

    alternates: {
      canonical: `https://www.tekzo.com.bd/shop/offer/${slug}`,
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

export default async function OfferSlugPage({ params, searchParams }) {
  const { slug } = await params;
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const data = await getOfferWithProducts(slug, currentPage);

  if (!data?.offer) notFound();

  const { offer, products = [], pagination } = data;

  return (
    <div>
      <Banner image={offer.banner} title={offer.title} />
      <div className="">
        <Breadcrumbs />

        <div className="w-full bg-white py-4">
          {/* Title + Countdown row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight max-w-2xl">
              {offer.title}
            </h1>
            <CountdownTimer endAt={offer.end_at} />
          </div>

          <div className="border-t border-gray-100 mb-4" />

          {/* Item count */}
          <p className="text-sm text-gray-700 mb-6">
            Showing:{" "}
            <span className="font-bold">
              ({pagination?.total ?? products.length} Items)
            </span>
          </p>

          {/* Product grid */}
          <div className="mt-4 lg:mt-6 xl:mt-8 overflow-x-clip grid grid-cols-2 lg:grid-cols-4 my-gap">
            {products.map((product) => (
              <CardMain
                key={product.id}
                product={product}
                name={product.product_name}
                currentPrice={product.final_price}
                originalPrice={product.regular_price}
                discountPercentage={product.discount_label}
                discountAmount={product.discount_amount}
                image={product.product_image}
                link={product.slug}
                isStock={"true"}
                from={"offer"}
                offerName={product?.brand?.name}
                offerLink={product?.brand?.slug}
              />
            ))}
          </div>

          <Pagination shopProducts={{ pagination }} currentPage={currentPage} />
        </div>
      </div>
    </div>
  );
}
