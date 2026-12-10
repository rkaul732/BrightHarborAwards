import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { staffingAuthUrl, staffingAuthKey } from "./staffing-auth-config";

export async function createPageSupabase() {
  const cookieStore = await cookies();
  return createServerClient(staffingAuthUrl, staffingAuthKey, {
    cookies: { getAll: () => cookieStore.getAll() },
  });
}
