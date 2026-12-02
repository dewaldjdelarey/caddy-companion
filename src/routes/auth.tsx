import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { BrandLockup } from "@/components/caddy/Brand";
import { GoogleButton } from "@/components/caddy/GoogleButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — CADDY APP" },
      { name: "description", content: "Sign in or create your CADDY APP golfer account." },
      { property: "og:title", content: "Sign in — CADDY APP" },
      { property: "og:description", content: "Sign in or create your CADDY APP golfer account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signin" | "signup" | "forgot";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) void navigate({ to: "/home", replace: true });
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && session) void navigate({ to: "/home", replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error(error.message === "Invalid login credentials" ? "That email and password don't match." : error.message);
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/home" },
        });
        if (error) throw new Error(error.message);
        if (!data.session) setNotice("Check your inbox and confirm your email to finish creating your account.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw new Error(error.message);
        setNotice("If an account exists for that email, a reset link is on its way.");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function social(provider: "google" | "lovable") {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin + "/auth" });
    if (result.error) {
      toast.error("Sign-in didn't complete. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-primary text-primary-foreground">
      <div className="px-6 pt-10 pb-8">
        <BrandLockup />
        <h1 className="mt-10 font-display text-4xl font-extrabold leading-tight tracking-tight">
          Your scorecard.<br />Your caddie.<br /><span className="text-brand-accent">Your game.</span>
        </h1>
      </div>
      <div className="flex-1 rounded-t-3xl bg-background px-6 py-8 text-foreground">
        <div className="mx-auto max-w-md">
          {mode === "forgot" ? (
            <div>
              <h2 className="font-display text-2xl font-bold">Reset your password</h2>
              <p className="mt-1 text-sm text-muted-foreground">We'll email you a secure link.</p>
              <AuthForm mode={mode} email={email} setEmail={setEmail} password={password} setPassword={setPassword} busy={busy} onSubmit={submit} />
              <Button variant="link" className="mt-2 px-0" onClick={() => setMode("signin")}>Back to sign in</Button>
            </div>
          ) : (
            <Tabs value={mode} onValueChange={(v) => { setMode(v as Mode); setNotice(null); }}>
              <TabsList className="grid h-12 w-full grid-cols-2 rounded-full">
                <TabsTrigger value="signin" className="rounded-full">Sign in</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-full">Create account</TabsTrigger>
              </TabsList>
              <TabsContent value={mode}>
                <AuthForm mode={mode} email={email} setEmail={setEmail} password={password} setPassword={setPassword} busy={busy} onSubmit={submit} />
                {mode === "signin" ? (
                  <Button variant="link" className="mt-1 px-0" onClick={() => setMode("forgot")}>Forgot password?</Button>
                ) : null}
                <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" />
                </div>
                <div className="space-y-3">
                  <GoogleButton onClick={() => void social("google")} disabled={busy} />
                  <Button type="button" variant="outline" className="h-12 w-full rounded-full" disabled={busy} onClick={() => void social("lovable")}>
                    Continue with Lovable
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          )}
          {notice ? <p role="status" className="mt-5 rounded-xl bg-muted p-4 text-sm">{notice}</p> : null}
        </div>
      </div>
    </div>
  );
}

function AuthForm(props: {
  mode: Mode;
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  busy: boolean;
  onSubmit: (e: FormEvent) => void;
}) {
  const label = props.mode === "signin" ? "Sign in" : props.mode === "signup" ? "Create account" : "Send reset link";
  return (
    <form onSubmit={props.onSubmit} className="mt-6 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" required className="h-12" value={props.email} onChange={(e) => props.setEmail(e.target.value)} />
      </div>
      {props.mode !== "forgot" ? (
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" minLength={8} required className="h-12"
            autoComplete={props.mode === "signup" ? "new-password" : "current-password"}
            value={props.password} onChange={(e) => props.setPassword(e.target.value)} />
          {props.mode === "signup" ? <p className="text-xs text-muted-foreground">At least 8 characters.</p> : null}
        </div>
      ) : null}
      <Button type="submit" className="h-12 w-full rounded-full text-base font-semibold" disabled={props.busy}>
        {props.busy ? "Please wait…" : label}
      </Button>
    </form>
  );
}
