import Banner from "@/Components/ReuseableComponent/Banner";
import fetchAPI from "@/utils/fetchAPI";

async function getData(slug) {
  try {
    const result = await fetchAPI(`/policies/${slug}`);
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Fetch Error:", err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getData(slug);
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

const Policy = async ({ params }) => {
  const { slug } = await params;
  const privacyText = await getData(slug);

  if (!privacyText) {
    return (
      <div className="container pt-7 lg:pt-15 text-gray-700">
        <p>Content not found.</p>
      </div>
    );
  }

  return (
    <div>
      <Banner
        image={
          privacyText?.seoData?.banner || "/loginPage/contact-about-bg.webp"
        }
        title={privacyText.name ?? slug}
      />
      {privacyText.value && (
        <div className="container pt-7 lg:pt-15">
          <div
            className="
              prose max-w-none
              overflow-x-auto
              break-words
              [&_*]:max-w-full
              [&_img]:h-auto
              [&_img]:max-w-full
              [&_iframe]:max-w-full
              [&_pre]:overflow-x-auto
              [&_table]:w-max
              [&_table]:mt-4
              [&_table]:min-w-full
              [&_table]:border-collapse
              [&_table]:block
              [&_table]:overflow-x-auto
              [&_td]:whitespace-nowrap
              [&_th]:whitespace-nowrap
              "
            dangerouslySetInnerHTML={{ __html: privacyText.value }}
          />
        </div>
      )}
    </div>
  );
};

export default Policy;
