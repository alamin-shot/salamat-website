import fetchAPI from "@/utils/fetchAPI";
import Link from "next/link";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";

// fetch feature products
async function getData() {
  try {
    const result = await fetchAPI("/policies");

    // Probable paths based on common patterns
    if (result?.data) return result.data;

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

const PolicyLinks = async () => {
  const Links = await getData();

  return (
    <div className="bg-transparent">
      <h3 className="font-semibold  text-sm mb-4 text-gray-800">Policies</h3>
      <ul className="space-y-2 text-sm">
        {Links.map((link, index) => (
          <li key={index}>
            <PreFetchLink
              href={`/policy/${link.type}`}
              className="font-thin text-gray-800 hover:text-primary transition"
            >
              {link.name}
            </PreFetchLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PolicyLinks;
