import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AccountAvatar } from "@/components/caddy/AccountAvatar";
import { ProfileForm } from "@/components/caddy/ProfileForm";
import { RouteError, RouteNotFound } from "@/components/caddy/RouteError";
import { Button } from "@/components/ui/button";
import { accountQueryOptions, experienceLabel, unitLabel } from "@/lib/account";
import { readGolfBag } from "@/lib/caddy-domain";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Profile — CADDY APP" }, { name: "description", content: "Manage your golfer profile and preferences." }, { property: "og:title", content: "Profile — CADDY APP" }, { property: "og:description", content: "Manage your golfer profile and preferences." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQueryOptions()),
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
  component: ProfilePage,
});

function ProfilePage() {
  const { data } = useSuspenseQuery(accountQueryOptions());
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const name = data.profile?.display_name || "Golfer";
  const bag = readGolfBag(data.settings?.golf_bag).clubs;

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) toast.error("We couldn't sign you out. Please try again.");
    await navigate({ to: "/auth", replace: true });
  }

  if (editing) {
    return (
      <div>
        <h1 className="mb-2 font-display text-3xl font-extrabold">Edit profile</h1>
        <p className="mb-7 text-muted-foreground">Your settings are saved to your account.</p>
        <ProfileForm account={data} submitLabel="Save changes" onSaved={() => setEditing(false)} />
        <Button variant="ghost" className="mt-2 w-full rounded-full" onClick={() => setEditing(false)}>Cancel</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-7 flex items-center gap-4">
        <AccountAvatar name={name} path={data.profile?.avatar_path ?? null} className="h-16 w-16" />
        <div className="min-w-0">
          <h1 className="truncate font-display text-2xl font-extrabold">{name}</h1>
          <p className="truncate text-sm text-muted-foreground">{data.email}</p>
        </div>
      </div>
      <div className="divide-y divide-border rounded-xl border border-border bg-card px-4">
        <Detail label="Experience" value={experienceLabel(data.settings?.golf_experience)} />
        <Detail label="Distance units" value={unitLabel(data.settings?.distance_units)} />
        <Detail label="Handicap" value={data.settings?.handicap_index == null ? "Unknown" : data.settings.handicap_index.toFixed(1)} />
        <div className="py-4">
          <p className="text-xs font-semibold uppercase text-muted-foreground">Golf bag</p>
          <p className="mt-1 text-sm">{bag.length ? bag.join(", ") : "Not set"}</p>
        </div>
      </div>
      <Button className="mt-5 h-12 w-full rounded-full" onClick={() => setEditing(true)}>Edit profile</Button>
      <Button variant="outline" className="mt-3 h-12 w-full rounded-full" onClick={() => void signOut()}>
        <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />Sign out
      </Button>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="max-w-[65vw] truncate text-right text-sm font-semibold sm:max-w-xs">{value}</p>
    </div>
  );
}
