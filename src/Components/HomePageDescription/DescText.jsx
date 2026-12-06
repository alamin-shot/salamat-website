export default function DescText({ companySetting }) {
  const desc = companySetting?.seoData?.long_description || "";

  if (!desc) return null;

  return (
    <div className="my-5">
      <div
        className="p-5 bg-white border border-gray-200 rounded-2xl text-gray-600 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: desc }}
      ></div>
    </div>
  );
}
