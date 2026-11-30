import { describe, expect, it } from "vitest";

import {
  createOnboardingSettingsPayload,
  DEFAULT_DISTANCE_UNIT,
  parseGolfBagText,
} from "@/lib/onboarding-model";

describe("CADDY APP onboarding settings", () => {
  it("defaults distance units to metres", () => {
    expect(DEFAULT_DISTANCE_UNIT).toBe("meters");
  });

  it("stores an unknown handicap as null", () => {
    const settings = createOnboardingSettingsPayload({
      experience: "beginner",
      distanceUnit: "meters",
      handicapChoice: "unknown",
      handicapValue: "",
      golfBagText: "",
    });

    expect(settings.handicap_index).toBeNull();
  });

  it("allows the optional golf bag to be skipped", () => {
    expect(parseGolfBagText("")).toEqual({ clubs: [] });
  });
});