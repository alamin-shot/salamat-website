import fetchAPI from "@/utils/fetchAPI";
import PreOwnedDeviceClient from "@/Components/PreownedDevice/PreOwnedDeviceClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const res = await fetchAPI(`/pre-owneds/${slug}/products`);
    const seo = res?.data?.seoData;
    if (!seo) return {};
    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.tags,
      alternates: { canonical: seo.canonical },
      openGraph: {
        title: seo.title,
        description: seo.description,
        siteName: seo.siteName,
        images: seo.ogImage ? [{ url: seo.ogImage }] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function PreOwnedDevicePage({ params }) {
  const { slug } = await params;

  const [productsRes, conditionsRes, storagesRes] = await Promise.allSettled([
    fetchAPI(`/pre-owneds/${slug}/products`),
    fetchAPI(`/conditions`),
    fetchAPI(`/storages`),
  ]);

  if (productsRes.status === "rejected") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl mb-4 mx-auto">
            ⚠️
          </div>
          <p className="text-base font-semibold text-gray-700 mb-1">
            Error loading products
          </p>
          <p className="text-sm text-gray-400">
            {productsRes.reason?.message || "Failed to load products"}
          </p>
        </div>
      </div>
    );
  }

  const listings = productsRes.value?.data?.preOwneds ?? [];
  const brand = productsRes.value?.data?.brand ?? null;
  const conditions =
    conditionsRes.status === "fulfilled"
      ? (conditionsRes.value?.data ?? [])
      : [];
  const storages =
    storagesRes.status === "fulfilled" ? (storagesRes.value?.data ?? []) : [];

  return (
    <PreOwnedDeviceClient
      listings={listings}
      conditions={conditions}
      storages={storages}
      brand={brand}
    />
  );
}
