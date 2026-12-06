import { notFound } from "next/navigation";

// Careers can be hidden: with CAREERS_ENABLED false every /careers route (listing, apply/[slug],
// application-form) returns 404.
const CAREERS_ENABLED = true;

export default function CareersLayout({ children }) {
    if (!CAREERS_ENABLED)
        notFound();
    return children;
}
