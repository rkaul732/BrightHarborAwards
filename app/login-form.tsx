"use client";

import { useMemo, useState, type FormEvent } from "react";
import { browserSupabase } from "../lib/supabase";
import { isBrightHarborEmail } from "../lib/email";

export default function LoginForm() {
  const supabase = useMemo(browserSupabase, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = email.trim().toLowerCase();
    if (!isBrightHarborEmail(address)) { setError("Use your @brightharbor.org work email address."); return; }
    setLoading(true); setError("");
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email: address, password });
      if (authError) setError("Email or password is incorrect. Use your Bright Harbor Staffing credentials.");
      else window.location.replace("/");
    } catch { setError("Unable to reach the sign-in service. Please try again."); }
    finally { setLoading(false); }
  }

  return <form className="login-form" onSubmit={submit}>
    <label htmlFor="login-email">Work email</label><input id="login-email" type="email" autoComplete="username" required placeholder="you@brightharbor.org" value={email} onChange={event => setEmail(event.target.value)} />
    <label htmlFor="login-password">Bright Harbor Staffing password</label><input id="login-password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} />
    <button disabled={loading} className="button button-primary login-button" type="submit">{loading ? "Please wait..." : "Sign in"}</button>
    <p className="email-domain-hint">Use the same work email and password as Bright Harbor Staffing.</p>
    {error && <div className="login-feedback error" role="alert">{error}</div>}
  </form>;
}
