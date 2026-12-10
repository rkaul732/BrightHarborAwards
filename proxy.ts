import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";
import { staffingAuthUrl, staffingAuthKey } from "./lib/staffing-auth-config";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const supabase = createServerClient(staffingAuthUrl, staffingAuthKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const destination = request.nextUrl.pathname === "/login"
    ? data?.claims ? "/" : null
    : data?.claims ? null : "/login";
  if (!destination) return response;

  const redirect = NextResponse.redirect(new URL(destination, request.url));
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
  for (const name of ["cache-control", "expires", "pragma"]) {
    const value = response.headers.get(name);
    if (value) redirect.headers.set(name, value);
  }
  return redirect;
}

export const config = { matcher: ["/", "/login"] };
