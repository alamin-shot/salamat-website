import fetchAPI from "@/utils/fetchAPI";
import HomePage from "./HomePage";
import HomePageSalamat from "./HomePageSalamat";

// fetch sliders images
async function getSliderData() {
  try {
    const result = await fetchAPI("/sliders");

    // Probable paths based on common patterns
    if (result?.data) return result.data;

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

// fetch home page category
// fetch feature products
async function getCat() {
  try {
    const result = await fetchAPI("/home-categories");

    // Probable paths based on common patterns
    if (result) return result;

    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

// fetch brands
async function getBrands() {
  try {
    const result = await fetchAPI("/brands");

    return result?.data || [];
  } catch (err) {
    console.error("Brands fetch error:", err);
    return [];
  }
}

const Home = async () => {
  const slidersData = await getSliderData();
  const categoriesData = await getCat();
  const brands = await getBrands();

  return (
    <div>
      <HomePageSalamat
        slidersData={slidersData}
        categoriesData={categoriesData}
        brands={brands}
      ></HomePageSalamat>
      {/* <HomePage slidersData={slidersData} categoriesData={categoriesData} brands={brands}></HomePage> */}
    </div>
  );
};

export default Home;
