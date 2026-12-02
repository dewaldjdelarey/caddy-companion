import { useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { supabase } from "@/integrations/supabase/client";
import { readGolfBag, type DistanceUnit, type ExperienceLevel } from "@/lib/caddy-domain";
import type { AccountData } from "@/lib/account";
import { createOnboardingSettingsPayload, type HandicapChoice } from "@/lib/onboarding-model";
import { removeProfilePhoto, uploadProfilePhoto } from "@/lib/profile-photos";

const toggleItem = "h-11 flex-1 rounded-full border border-border data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground";

export function ProfileForm({ account, submitLabel, onSaved }: { account: AccountData; submitLabel: string; onSaved: () => void }) {
  const queryClient = useQueryClient();
  const s = account.settings;
  const [displayName, setDisplayName] = useState(account.profile?.display_name ?? "");
  const [experience, setExperience] = useState<ExperienceLevel>((s?.golf_experience as ExperienceLevel | null) ?? "beginner");
  const [distanceUnit, setDistanceUnit] = useState<DistanceUnit>(s?.distance_units === "yards" ? "yards" : "meters");
  const [handicapChoice, setHandicapChoice] = useState<HandicapChoice>(s?.handicap_index != null ? "known" : "unknown");
  const [handicapValue, setHandicapValue] = useState(s?.handicap_index != null ? String(s.handicap_index) : "");
  const [golfBagText, setGolfBagText] = useState(readGolfBag(s?.golf_bag).clubs.join(", "));
  const [photo, setPhoto] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const name = displayName.trim();
    if (!name) return toast.error("Add a display name.");
    if (handicapChoice === "known") {
      const n = Number(handicapValue);
      if (handicapValue.trim() === "" || Number.isNaN(n) || n < -10 || n > 54) {
        return toast.error("Enter a handicap between -10 and 54, or choose “I don't know”.");
      }
    }
    setBusy(true);
    try {
      let avatarPath = account.profile?.avatar_path ?? null;
      if (photo) {
        const newPath = await uploadProfilePhoto(account.userId, photo);
        if (avatarPath) await removeProfilePhoto(avatarPath).catch(() => undefined);
        avatarPath = newPath;
      }
      const payload = createOnboardingSettingsPayload({ experience, distanceUnit, handicapChoice, handicapValue, golfBagText });
      const { error: pErr } = await supabase.from("profiles").upsert({
        id: account.userId, display_name: name, avatar_path: avatarPath, onboarding_complete: true,
      });
      if (pErr) throw new Error("We couldn't save your profile.");
      const { error: sErr } = await supabase.from("user_settings").upsert({ user_id: account.userId, ...payload });
      if (sErr) throw new Error("We couldn't save your golf settings.");
      await queryClient.invalidateQueries({ queryKey: ["account"] });
      toast.success("Saved.");
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="display-name">Display name</Label>
        <Input id="display-name" required maxLength={40} className="h-12" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Golf experience</legend>
        <ToggleGroup type="single" value={experience} onValueChange={(v) => v && setExperience(v as ExperienceLevel)} className="flex gap-2">
          <ToggleGroupItem value="beginner" className={toggleItem}>Beginner</ToggleGroupItem>
          <ToggleGroupItem value="intermediate" className={toggleItem}>Intermediate</ToggleGroupItem>
          <ToggleGroupItem value="advanced" className={toggleItem}>Advanced</ToggleGroupItem>
        </ToggleGroup>
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Distance units</legend>
        <ToggleGroup type="single" value={distanceUnit} onValueChange={(v) => v && setDistanceUnit(v as DistanceUnit)} className="flex gap-2">
          <ToggleGroupItem value="meters" className={toggleItem}>Metres</ToggleGroupItem>
          <ToggleGroupItem value="yards" className={toggleItem}>Yards</ToggleGroupItem>
        </ToggleGroup>
      </fieldset>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Handicap</legend>
        <ToggleGroup type="single" value={handicapChoice} onValueChange={(v) => v && setHandicapChoice(v as HandicapChoice)} className="flex gap-2">
          <ToggleGroupItem value="known" className={toggleItem}>I know it</ToggleGroupItem>
          <ToggleGroupItem value="unknown" className={toggleItem}>I don't know</ToggleGroupItem>
        </ToggleGroup>
        {handicapChoice === "known" ? (
          <Input aria-label="Handicap index" inputMode="decimal" placeholder="e.g. 18.4" className="h-12" value={handicapValue} onChange={(e) => setHandicapValue(e.target.value)} />
        ) : (
          <p className="text-xs text-muted-foreground">No problem — handicap calculation arrives in a later phase.</p>
        )}
      </fieldset>
      <div className="space-y-2">
        <Label htmlFor="photo">Profile picture (optional)</Label>
        <Input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bag">Your golf bag (optional)</Label>
        <Textarea id="bag" placeholder="Driver, 3 Wood, 7 Iron, Putter" value={golfBagText} onChange={(e) => setGolfBagText(e.target.value)} />
        <p className="text-xs text-muted-foreground">Separate clubs with commas or new lines.</p>
      </div>
      <Button type="submit" className="h-12 w-full rounded-full text-base font-semibold" disabled={busy}>
        {busy ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
