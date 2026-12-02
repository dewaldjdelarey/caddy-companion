import { queryOptions } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";
import type { GolferProfile, GolferSettings } from "@/lib/caddy-domain";

export interface AccountData {
  userId: string;
  email: string | null;
  profile: GolferProfile | null;
  settings: GolferSettings | null;
}

export const accountQueryOptions = () =>
  queryOptions({
    queryKey: ["account"],
    queryFn: async (): Promise<AccountData> => {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user) throw new Error("Your session has ended. Please sign in again.");
      const user = userData.user;

      const [profileRes, settingsRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("user_settings").select("*").eq("user_id", user.id).maybeSingle(),
      ]);
      if (profileRes.error || settingsRes.error) {
        throw new Error("We couldn't load your golfer profile. Please try again.");
      }
      return {
        userId: user.id,
        email: user.email ?? null,
        profile: profileRes.data,
        settings: settingsRes.data,
      };
    },
  });

export function experienceLabel(value: string | null | undefined): string {
  if (value === "beginner") return "Beginner";
  if (value === "intermediate") return "Intermediate";
  if (value === "advanced") return "Advanced";
  return "Not set";
}

export function unitLabel(value: string | null | undefined): string {
  return value === "yards" ? "Yards" : "Metres";
}
