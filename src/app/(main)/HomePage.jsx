import Categories from "@/Components/Home/Categories/Categories";
import Features from "@/Components/Home/FeaturesProduct/Features";
import FlashSale from "@/Components/Home/FlashSale/FlashSale";
import LiveSection from "@/Components/Home/LiveSection/LiveSection";
import NewsCoverage from "@/Components/Home/NewsCoverage/NewsCoverage";
import HomePageDescription from "@/Components/HomePageDescription/HomePageDescription";
import Banner from "@/Components/ReuseableComponent/Banner";
import fetchAPI from "@/utils/fetchAPI";

async function getCompanySetting() {
  try {
    const result = await fetchAPI("/settings");
    if (result?.data) return result.data;
    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

const HomePage = async ({ slidersData, categoriesData, brands }) => {
  const companySetting = await getCompanySetting();
  return (
    <main>
      <Banner
        image={"/loginPage/contact-about-bg.webp"}
        title={"Claim A Warranty"}
        from={"home"}
        slidersData={slidersData}
        categoriesData={categoriesData}
      ></Banner>
      <Categories
        slidersData={slidersData}
        categoriesData={categoriesData}
      ></Categories>
      <FlashSale slidersData={slidersData}></FlashSale>
      <Features slidersData={slidersData} brands={brands}></Features>
      <LiveSection></LiveSection>
      <NewsCoverage slidersData={slidersData}></NewsCoverage>
      <HomePageDescription
        companySetting={companySetting}
      ></HomePageDescription>
    </main>
  );
};

export default HomePage;
