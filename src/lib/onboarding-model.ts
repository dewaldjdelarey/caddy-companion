import type { DistanceUnit, ExperienceLevel, GolfBag } from "@/lib/caddy-domain";

export const DEFAULT_DISTANCE_UNIT: DistanceUnit = "meters";

export type HandicapChoice = "unknown" | "known";

export interface OnboardingSettingsInput {
  experience: ExperienceLevel;
  distanceUnit: DistanceUnit;
  handicapChoice: HandicapChoice;
  handicapValue: string;
  golfBagText: string;
}

export interface OnboardingSettingsPayload {
  golf_experience: ExperienceLevel;
  distance_units: DistanceUnit;
  handicap_index: number | null;
  golf_bag: GolfBag;
}

export function parseGolfBagText(value: string): GolfBag {
  return {
    clubs: value
      .split(/[\n,]+/)
      .map((club) => club.trim())
      .filter(Boolean),
  };
}

export function createOnboardingSettingsPayload(
  input: OnboardingSettingsInput,
): OnboardingSettingsPayload {
  return {
    golf_experience: input.experience,
    distance_units: input.distanceUnit || DEFAULT_DISTANCE_UNIT,
    handicap_index:
      input.handicapChoice === "known" && input.handicapValue.trim() !== ""
        ? Number(input.handicapValue)
        : null,
    golf_bag: parseGolfBagText(input.golfBagText),
  };
}