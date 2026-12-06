import { Mail, Phone, MapPin } from "lucide-react";
import Banner from "@/Components/ReuseableComponent/Banner";
import Breadcrumbs from "@/Components/ReuseableComponent/Breadcrumbs";
import ContactForm from "@/Components/Contact/ContactForm";
import fetchAPI from "@/utils/fetchAPI";

async function getContactSeoData() {
  try {
    const result = await fetchAPI("/seos/contact-us");
    if (result?.data) return result.data;
    return null;
  } catch (err) {
    console.error("Contact Us Fetch Error:", err);
    return null;
  }
}
async function getCompanySetting() {
  try {
    const result = await fetchAPI("/settings");

    // Probable paths based on common patterns
    if (result?.data) return result.data;

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

export async function generateMetadata() {
  const seoData = await getContactSeoData();
  if (!seoData) return {};

  return {
    title: seoData.title,
    description: seoData.description,
    keywords: seoData.tags ? seoData.tags.split(",").map((t) => t.trim()) : [],
    openGraph: {
      title: seoData.title,
      description: seoData.description,
      url: `${seoData.canonicalUrl}/contact-us`,
      siteName: seoData.siteName,
      images: [
        {
          url: seoData?.ogImage || "/loginPage/contact-about-bg.webp",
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
      description: seoData?.description,
      images: [
        { url: seoData?.ogImage, width: 1200, height: 630, alt: seoData.title },
      ],
    },
    alternates: {
      canonical: `${seoData.canonicalUrl}/contact-us`,
    },
  };
}

export default async function ContactPage() {
  const companySetting = await getCompanySetting();
  const seoData = await getContactSeoData();

  return (
    <div>
      <Banner
        image={seoData?.banner || "/all-product-banner.webp"}
        title={seoData?.title || "Contact Us"}
      />
      <div className="container">
        <Breadcrumbs />
        <div className="max-w-6xl mx-auto pt-4 py-0 lg:py-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form — Client Component */}
          <ContactForm />

          {/* Contact Info — stays server-rendered */}
          <div className="lg:col-span-1 space-y-10">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                Contact Info
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full text-[#FF9900]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Address</h4>
                    <p className="text-gray-500 text-sm">
                      {companySetting?.primary_address || ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full text-[#FF9900]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Phone</h4>
                    <p className="text-gray-500 text-sm">
                      {companySetting?.primary_phone_number || ""}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 p-3 rounded-full text-[#FF9900]">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">Email</h4>
                    <p className="text-gray-500 text-sm">
                      {companySetting?.support_email || ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full h-64 rounded-3xl overflow-hidden relative">
              <iframe
                src={companySetting?.location_link}
                className="w-full h-full transition-all duration-[2s] ease-in-out"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
