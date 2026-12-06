import ProfileView from "./ProfileView";
import { getAuthUser } from "@/fetch-API/getAuthUser";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const user = await getAuthUser();

  console.log("user:", user);

  if (!user) redirect("/login");

  return (
    <div>
      <title>Profile - Tekzo Dashboard</title>
      <ProfileView user={user} />
    </div>
  );
}
