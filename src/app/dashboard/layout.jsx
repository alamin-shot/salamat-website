import Sidebar from "@/Components/Dashboard/Sidebar";
import { Exo_2 } from "next/font/google";
import "./dashboard.css";
import { getAuthUser } from "@/fetch-API/getAuthUser";
import Navbar from "@/Components/Navbar/Navbar";
import fetchAPI from "@/utils/fetchAPI";
import Navbar2 from "@/Components/Navbar/Navbar2";

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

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

export default async function DashboardLayout({ children }) {
  const companySetting = await getCompanySetting();
  const user = await getAuthUser();
  return (
    <div className={`${exo2.className} flex w-full h-screen overflow-hidden`}>
      <title>Tekzo Dashboard</title>
      {/* 1. DESKTOP SIDEBAR: Stays on the left, scrolls internally */}
      <aside className="hidden lg:flex flex-col lg:w-[380px] lg:shrink-0 h-full border-r border-gray-100 overflow-y-auto">
        <Sidebar user={user} />
      </aside>

      {/* 2. RIGHT SECTION: A vertical flex container for Mobile Header + Main Content */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* MOBILE HEADER: Stays at the top of the flex column */}
        <div className="lg:hidden w-full flex-none bg-white border-b border-gray-100 z-50">
          <Sidebar mobileView={true} user={user} />
        </div>

        {/* MAIN AREA: Only this part scrolls */}
        <main className="flex-1 bg-gray-50 overflow-y-auto no-scrollbar">
          <div className="p-4 lg:p-8">
            <div className="">{children}</div>
          </div>
        </main>
      </div>
      {/* <Navbar companySetting={companySetting}></Navbar> */}
      <Navbar2 companySetting={companySetting}></Navbar2>
    </div>
  );
}
