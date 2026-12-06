import Title from "../../ReuseableComponent/Title";
import TitleHeading from "../../ReuseableComponent/TitleHeading";
import Section from "../../ReuseableComponent/Section";
import News from "@/Components/news/News";
import fetchAPI from "@/utils/fetchAPI";

// news data for card
// const newsData = [
//   {
//     image: "/news-coverage/news1.jpg",
//     date: "21 Mar, 2024",
//     title: "TEKZO Grand Opening Today",
//     desc: "We’re all set to serve you better. The wait is over — it’s finally happening! Experience the most exciting launch of the season.",
//   },
//   {
//     image: "/news-coverage/news2.jpg",
//     date: "21 Mar, 2024",
//     title: "TEKZO Grand Opening Today",
//     desc: "We’re all set to serve you better. The wait is over — it’s finally happening! Experience the most exciting launch of the season.",
//   },
//   {
//     image: "/news-coverage/news1.jpg",
//     date: "21 Mar, 2024",
//     title: "TEKZO Grand Opening Today",
//     desc: "We’re all set to serve you better. The wait is over — it’s finally happening! Experience the most exciting launch of the season.",
//   },
//   {
//     image: "/news-coverage/news2.jpg",
//     date: "21 Mar, 2024",
//     title: "TEKZO Grand Opening Today",
//     desc: "We’re all set to serve you better. The wait is over — it’s finally happening! Experience the most exciting launch of the season.",
//   },
//   {
//     image: "/news-coverage/news1.jpg",
//     date: "21 Mar, 2024",
//     title: "TEKZO Grand Opening Today",
//     desc: "We’re all set to serve you better. The wait is over — it’s finally happening! Experience the most exciting launch of the season.",
//   },
// ];

// fetch feature products
async function getNewsData() {
  try {
    const result = await fetchAPI("/news");

    // Probable paths based on common patterns
    if (result?.data?.news) return result.data.news;
    return [];
  } catch (err) {
    console.error("Fetch Error:", err);
    return [];
  }
}

const NewsCoverage = async () => {
  const newsData = await getNewsData();
  return (
    <div className="mt-1 lg:mt-3">
      <Section>
        <TitleHeading>
          <Title>Source Of Tech News Coverage</Title>
        </TitleHeading>
        <div className=" overflow-x-clip ">
          <News newsData={newsData}></News>
        </div>
      </Section>
    </div>
  );
};

export default NewsCoverage;
