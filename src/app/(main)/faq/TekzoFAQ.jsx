import { HelpCircle } from "lucide-react";
import Title from "@/Components/ReuseableComponent/Title";

function FAQCard({ faq, index, lang }) {
  const isTeal = lang === "en";
  const config = isTeal
    ? {
        iconBg: "bg-teal-50",
        iconColor: "text-teal-600",
        border: "border-teal-500",
      }
    : {
        iconBg: "bg-orange-50",
        iconColor: "text-orange-500",
        border: "border-orange-400",
      };

  return (
    <div
      className={`relative bg-[#fbf9ff] rounded-2xl border-2 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${config.border}`}
    >
      <div className="p-3 lg:p-5">
        <div className="flex items-start gap-3">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${config.iconBg}`}
          >
            <HelpCircle className={`w-4 h-4 ${config.iconColor}`} />
          </div>
          <p className="text-sm lg:text-base font-semibold bg-linear-to-r from-[#18ac8f] via-[#6baa0b] to-[#e96c27] bg-clip-text text-transparent leading-snug flex-1 min-w-0">
            {faq.question}
          </p>
        </div>
        <div className="h-px bg-gray-200 my-2 lg:my-4 ml-12" />
        <div
          className="text-sm text-gray-500 leading-relaxed pl-12 pb-1 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: faq.answer }}
        />
      </div>
    </div>
  );
}

function FAQColumn({ faqs, lang }) {
  return (
    <div className="flex flex-col gap-4">
      {faqs.map((faq, index) => (
        <FAQCard key={faq.id} faq={faq} index={index} lang={lang} />
      ))}
    </div>
  );
}

export default function TekzoFAQ({ faqs = [] }) {
  const enFaqs = faqs.filter((f) => f.lang === "en");
  const bnFaqs = faqs.filter((f) => f.lang === "bn");

  return (
    <section className="pt-5 lg:pt-10 pb-12 lg:pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 lg:mb-12">
          <div className="flex justify-center mb-2">
            <Title>Frequently Asked Questions</Title>
          </div>
          <p className="text-gray-500 text-xs lg:text-sm max-w-md mx-auto">
            Everything you need to know about TEKZO — in English and Bangla.
          </p>
        </div>

        {faqs.length === 0 ? (
          <p className="text-center text-gray-400 py-16">No FAQs available.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {enFaqs.length > 0 && <FAQColumn faqs={enFaqs} lang="en" />}
            {bnFaqs.length > 0 && <FAQColumn faqs={bnFaqs} lang="bn" />}
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-10">
          Still have questions?{" "}
          <a
            href="mailto:support@tekzo.com.bd?subject=FAQ%20Inquiry"
            className="text-teal-600 hover:underline font-medium"
          >
            Contact our support team
          </a>
        </p>
      </div>
    </section>
  );
}
