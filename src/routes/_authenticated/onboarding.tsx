import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { BrandLockup } from "@/components/caddy/Brand";
import { ProfileForm } from "@/components/caddy/ProfileForm";
import { accountQueryOptions } from "@/lib/account";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: "Set up your profile — CADDY APP" }, { name: "description", content: "Tell CADDY APP about your game." }, { property: "og:title", content: "Set up your profile — CADDY APP" }, { property: "og:description", content: "Tell CADDY APP about your game." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQueryOptions()),
  component: Onboarding,
});

function Onboarding() {
  const { data } = useSuspenseQuery(accountQueryOptions());
  const navigate = useNavigate();
  return (
    <div>
      <BrandLockup />
      <h1 className="mt-8 font-display text-3xl font-extrabold tracking-tight">Welcome to the clubhouse</h1>
      <p className="mt-1 mb-8 text-muted-foreground">A few details so CADDY APP fits your game. You can change these later.</p>
      <ProfileForm account={data} submitLabel="Finish setup" onSaved={() => void navigate({ to: "/home", replace: true })} />
    </div>
  );
}
