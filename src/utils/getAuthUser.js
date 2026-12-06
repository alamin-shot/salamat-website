import clientFetchAPI from "@/utils/clientFetchAPI";

export async function getAuthUser() {
  try {
    const response = await clientFetchAPI("/customer/profile", "GET");
    return response?.data || null;
  } catch (error) {
    return null;
  }
}
