import Banner from "@/Components/ReuseableComponent/Banner";
import TekzoCareAbout from "@/Components/TekzoCare/TekzoCareAbout";
import TekzoCareFeatures from "@/Components/TekzoCare/TekzoCareFeatures";
import TekzoCareHero from "@/Components/TekzoCare/TekzoCareHero";
import TekzoCareMetrics from "@/Components/TekzoCare/TekzoCareMetrics";
import TekzoCarePromises from "@/Components/TekzoCare/TekzoCarePromises";
import TekzoCareServices from "@/Components/TekzoCare/TekzoCareServices";
import TekzoCareValueProposition from "@/Components/TekzoCare/TekzoCareValueProposition";

export default function page() {
  return (
    <div>
      <Banner image={"/all-product-banner.webp"} title={"tekzo care banner"} />
      <TekzoCareHero></TekzoCareHero>
      <TekzoCareAbout></TekzoCareAbout>
      <TekzoCareServices></TekzoCareServices>
      <TekzoCareMetrics></TekzoCareMetrics>
      <TekzoCarePromises></TekzoCarePromises>
      <TekzoCareFeatures></TekzoCareFeatures>
      <TekzoCareValueProposition></TekzoCareValueProposition>
    </div>
  );
}
