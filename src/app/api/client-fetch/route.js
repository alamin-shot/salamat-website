import {cookies} from "next/headers";
import {NextResponse} from "next/server";

const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function POST(request) {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
        const formData = await request.formData();
        const endpoint = formData.get("_endpoint");
        formData.delete("_endpoint");

        const response = await fetch(`${BASE_API_URL}${endpoint}`, {
            method: "POST",
            headers: {
                ...(token && {Authorization: `Bearer ${token}`}),
            },
            body: formData,
        });

        const data = await response.json();
        return NextResponse.json(data, {status: response.status});
    }

    const {endpoint, method, body} = await request.json();

    const response = await fetch(`${BASE_API_URL}${endpoint}`, {
        method: method || "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...(token && {Authorization: `Bearer ${token}`}),
        },
        ...(body && {body: JSON.stringify(body)}),
    });

    const data = await response.json();
    return NextResponse.json(data, {status: response.status});
}