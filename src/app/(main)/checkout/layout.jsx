import fetchAPI from "@/utils/fetchAPI";

async function getCheckoutSeoData() {
  try {
    const result = await fetchAPI("/seos/checkout");
    if (result?.data) return result.data;
    return null;
  } catch {
    return null;
  }
}

export async function generateMetadata() {
  const seoData = await getCheckoutSeoData();
  if (!seoData) {
    return {
      title: "Checkout | TEKZO",
      description: "Complete your purchase securely at TEKZO.",
    };
  }

  return {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.tags
      ? seoData.tags.split(",").map((t) => t.trim())
      : [],
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      url: `${seoData.canonicalUrl}/checkout`,
      siteName: seoData.siteName,
      images: [
        {
          url: seoData?.ogImage || "/og-default.webp",
          width: 1200,
          height: 630,
          alt: seoData.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seoData.title,
      description: seoData.description,
      images: [
        {
          url: seoData?.ogImage,
          width: 1200,
          height: 630,
          alt: seoData.title,
        },
      ],
    },
    alternates: {
      canonical: `${seoData.canonicalUrl}/checkout`,
    },
  };
}

export default async function CheckoutLayout({ children }) {
  const seoData = await getCheckoutSeoData();
  return (
    <>
      {seoData?.banner && (
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__CHECKOUT_BANNER__=${JSON.stringify(seoData.banner)}`,
          }}
        />
      )}
      {children}
    </>
  );
}
