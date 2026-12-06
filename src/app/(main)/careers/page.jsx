// app/(main)/careers/page.jsx  ← SERVER COMPONENT ONLY

import fetchAPI from "@/utils/fetchAPI";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import CareersClient from "@/Components/Careers/CareersClient";

// ─── Data Fetch ───────────────────────────────────────────────────────────────
async function getCareers() {
  try {
    const result = await fetchAPI("/careers");
    if (result?.data) return result.data;
    if (Array.isArray(result)) return result;
    return [];
  } catch (err) {
    console.error("Careers Fetch Error:", err);
    return [];
  }
}

async function getTeamMembers() {
  try {
    const result = await fetchAPI("/our-teams");
    return result?.data ?? result ?? [];
  } catch {
    return [];
  }
}

// ─── Dynamic SEO Metadata ─────────────────────────────────────────────────────
export async function generateMetadata() {
  const jobs = await getCareers();
  const seoData = jobs?.seoData;

  if (!seoData) return {};

  return {
    title: seoData?.title,
    description: seoData?.description,
    keywords: seoData?.tags ? seoData.tags.split(",").map((t) => t.trim()) : [],
    openGraph: {
      title: seoData?.title,
      description: seoData?.description,
      url: seoData?.canonical ? `${seoData.canonical}/careers` : undefined,
      locale: "en_US",
      siteName: seoData?.siteName,
      images: [
        {
          url: seoData?.ogImage || "/all-product-banner.webp",
          width: 1200,
          height: 630,
          alt: seoData?.title,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seoData?.title,
      description: seoData?.description,
      siteName: seoData?.siteName,
      images: [seoData?.ogImage || "/all-product-banner.webp"],
    },
    alternates: {
      canonical: seoData?.canonical ? `${seoData.canonical}/careers` : undefined,
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function CareersPage() {
  const [careersData, teams] = await Promise.all([getCareers(), getTeamMembers()]);

  return (
    <div>
      <Banner image={"/all-product-banner.webp"} title={"careers"} />
      <Breadcrumbs />
      <CareersClient jobs={careersData?.jobs} teams={teams} />
    </div>
  );
}