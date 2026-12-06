"use client";

import { usePathname } from "next/navigation";

// The Salamat home page (/) was designed on a plain white page; every other
// storefront page uses the #EFF4F4 page colour from the Tekzo layout.
export default function PageBackground({ children }) {
    const pathname = usePathname();
    return <div className={pathname === "/" ? "bg-white" : "bg-[#EFF4F4]"}>{children}</div>;
}
