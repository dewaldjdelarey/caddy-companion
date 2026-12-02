import { createFileRoute, Outlet, redirect, useLocation } from "@tanstack/react-router";

import { BottomNav } from "@/components/caddy/BottomNav";
import { supabase } from "@/integrations/supabase/client";
import { accountQueryOptions } from "@/lib/account";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ context, location }) => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    const account = await context.queryClient.ensureQueryData(accountQueryOptions());
    const onboarded = account.profile?.onboarding_complete === true;
    if (!onboarded && location.pathname !== "/onboarding") throw redirect({ to: "/onboarding" });
    if (onboarded && location.pathname === "/onboarding") throw redirect({ to: "/home" });
  },
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { pathname } = useLocation();
  const showNav = pathname !== "/onboarding";
  return (
    <div className="min-h-screen bg-background">
      <main className={showNav ? "mx-auto max-w-2xl px-5 pt-8 pb-28 md:pb-12 md:pl-32" : "mx-auto max-w-xl px-5 py-8"}>
        <Outlet />
      </main>
      {showNav ? <BottomNav /> : null}
    </div>
  );
}
