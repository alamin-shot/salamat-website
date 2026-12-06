export const dynamic = "force-dynamic";
import { Exo_2 } from "next/font/google";
import "./globals.css";
import { CounterProvider } from "@/context/CounterContext";
import { CompareProvider } from "@/context/CompareContext";
import EntryPopup from "@/Components/EntryPopup";
import { getCart } from "@/library/getCart";
import fetchAPI from "@/utils/fetchAPI";
import { cookies } from "next/headers";

const exo2 = Exo_2({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

async function getInitialCounts() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    if (!token) return { cartCount: 0, wishlistCount: 0 };

    const [cartRes, wishlistRes] = await Promise.allSettled([
      getCart(),
      fetchAPI("/customer/wishlists"),
    ]);

    const cartCount =
      cartRes.status === "fulfilled" ? (cartRes.value?.items?.length ?? 0) : 0;

    const wishlistPayload =
      wishlistRes.status === "fulfilled" ? (wishlistRes.value?.data ?? {}) : {};
    const wishlistItems =
      wishlistPayload.wishlists ??
      wishlistPayload.wishlistItems ??
      wishlistPayload.cartItems ??
      wishlistPayload.items ??
      (Array.isArray(wishlistPayload) ? wishlistPayload : []);
    const wishlistCount = Array.isArray(wishlistItems)
      ? wishlistItems.length
      : 0;

    return { cartCount, wishlistCount };
  } catch {
    return { cartCount: 0, wishlistCount: 0 };
  }
}

export default async function RootLayout({ children }) {
  const { cartCount, wishlistCount } = await getInitialCounts();

  return (
    <html lang="en">
      <body
        className={`${exo2.className} antialiased`}
        suppressHydrationWarning={true}
      >
        <CounterProvider
          initialCartCount={cartCount}
          initialWishlistCount={wishlistCount}
        >
          <CompareProvider>
            {/* <EntryPopup /> */}
            {children}
          </CompareProvider>
        </CounterProvider>
      </body>
    </html>
  );
}
