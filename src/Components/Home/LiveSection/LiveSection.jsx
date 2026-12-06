import Title from "@/Components/ReuseableComponent/Title";
import LiveProducts from "./LiveProducts";
import TitleHeading from "@/Components/ReuseableComponent/TitleHeading";
import fetchAPI from "@/utils/fetchAPI";

async function getReels() {
  try {
    const result = await fetchAPI("/reels-videos");
    return result?.data || [];
  } catch (err) {
    console.error("Reels fetch error:", err);
    return [];
  }
}

async function LiveSection() {
  const reels = await getReels();

  return (
    <div className="mt-4">
      <TitleHeading>
        <Title>Join the Tribe</Title>
      </TitleHeading>
      <LiveProducts reels={reels} />
    </div>
  );
}

export default LiveSection;
