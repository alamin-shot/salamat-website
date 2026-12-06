import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { fieldsOf } from "@/lib/json";

const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL;
const INTERNAL_API_TOKEN = process.env.INTERNAL_API_TOKEN;

// Endpoints guests may call without an auth_token (checkout, payment retry,
// order tracking and warranty claims).
const GUEST_ENDPOINTS = [
    "/customer/gust-phone-verify-request",
    "/customer/gust-phone-verify",
    "/customer/gust-buy-now",
    "/customer/gust-repay",
    "/customer/gust-check-coupon",
    "/order-tracking",
    "/customer/warranty-claims",
];

// Guest endpoints whose last segment varies (e.g. /job-apply/{slug}).
const GUEST_ENDPOINT_PREFIXES = [
    "/job-apply/",
];

// `GUEST_ENDPOINTS.includes(endpoint)` for an endpoint of any type, plus the
// prefixed ones above.
const isGuestEndpoint = (endpoint) => GUEST_ENDPOINTS.some((e) => e === endpoint) ||
    (typeof endpoint === "string" &&
        GUEST_ENDPOINT_PREFIXES.some((p) => endpoint.startsWith(p)));

// Forwards the upstream response. nginx/PHP answer some failures (413 upload
// too large, 502/504) with an HTML page instead of JSON; parsing that blindly
// threw and turned every such case into a generic 500, hiding the real status.
const forward = async (response) => {
    const text = await response.text();
    try {
        return NextResponse.json(JSON.parse(text), { status: response.status });
    }
    catch {
        const message = response.status === 413
            ? "The uploaded file is too large."
            : response.ok
                ? "Unexpected response from server."
                : `Request failed (${response.status}). Please try again.`;
        return NextResponse.json({ message }, { status: response.ok ? 502 : response.status });
    }
};

export async function POST(request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
        const formData = await request.formData();
        const endpoint = formData.get("_endpoint");
        formData.delete("_endpoint");

        if (!token && !isGuestEndpoint(endpoint)) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const response = await fetch(`${BASE_API_URL}${endpoint}`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                ...(token && { Authorization: `Bearer ${token}` }),
                ...(INTERNAL_API_TOKEN && { "X-Internal-Token": INTERNAL_API_TOKEN }),
            },
            body: formData,
        });

        return forward(response);
    }

    const payload = await request.json();
    const { endpoint, method, body } = fieldsOf(payload);

    if (!token && !isGuestEndpoint(endpoint)) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const response = await fetch(`${BASE_API_URL}${endpoint}`, {
        // fetch stringifies `method` itself; String() is the same conversion.
        method: String(method || "POST"),
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...(INTERNAL_API_TOKEN && { "X-Internal-Token": INTERNAL_API_TOKEN }),
        },
        ...(body ? { body: JSON.stringify(body) } : {}),
    });

    return forward(response);
}
