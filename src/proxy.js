import { NextResponse } from 'next/server';

const PROTECTED_ROUTES = ['/dashboard'];
const PUBLIC_ROUTES = ['/login', '/register'];

export async function proxy(request) {
    const token = request.cookies.get('auth_token')?.value;
    const { pathname } = request.nextUrl;

    const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
    const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));

    if (isPublicRoute && token) {
        return NextResponse.redirect(new URL('/dashboard/manage-account', request.url));
    }

    if (isProtectedRoute) {
        if (!token) return redirectToLogin(request);

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            });
            if (response.status === 401) return redirectToLogin(request);
        } catch (error) {
            return redirectToLogin(request);
        }
    }

    return NextResponse.next();
}

function redirectToLogin(request) {
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('auth_token');
    return response;
}

export const config = {
    matcher: ['/dashboard/:path*', '/login', '/register']
};