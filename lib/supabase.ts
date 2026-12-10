import { createClient } from "@supabase/supabase-js";
import { createBrowserClient } from "@supabase/ssr";
import { isBrightHarborEmail } from "./email";
import { staffingAuthUrl, staffingAuthKey } from "./staffing-auth-config";

export function browserSupabase() {
  return createBrowserClient(staffingAuthUrl, staffingAuthKey);
}

export function serverSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Supabase server credentials are not configured");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

export async function authenticatedUser(request: Request) {
  const token = request.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) return null;
  const authClient = createClient(staffingAuthUrl, staffingAuthKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  const { data, error } = await authClient.auth.getUser(token);
  return error || !data.user?.email || !isBrightHarborEmail(data.user.email) ? null : data.user;
}
