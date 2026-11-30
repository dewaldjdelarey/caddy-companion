import type { Json, Tables } from "@/integrations/supabase/types";

export type GolferProfile = Tables<"profiles">;
export type GolferSettings = Tables<"user_settings">;

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type DistanceUnit = "meters" | "yards";
export type GolfBag = { clubs: string[] };

export function readGolfBag(value: Json | null | undefined): GolfBag {
  if (!value || Array.isArray(value) || typeof value !== "object" || !("clubs" in value)) {
    return { clubs: [] };
  }

  const clubs = value["clubs"];
  return {
    clubs: Array.isArray(clubs) ? clubs.filter((club): club is string => typeof club === "string") : [],
  };
}

export interface GolfCourse {
  id: string;
  name: string;
  city: string | null;
  region: string | null;
  countryCode: string;
}

export interface CourseTee {
  id: string;
  courseId: string;
  name: string;
  courseRating: number | null;
  slopeRating: number | null;
}

export interface CourseHole {
  id: string;
  teeId: string;
  number: number;
  par: number;
  strokeIndex: number;
  distanceMeters: number | null;
  distanceYards: number | null;
}

export type RoundStatus = "planned" | "in_progress" | "completed" | "cancelled";

export interface GolfRound {
  id: string;
  courseId: string;
  teeId: string | null;
  ownerId: string;
  status: RoundStatus;
  startedAt: string | null;
  completedAt: string | null;
}

export interface RoundPlayer {
  id: string;
  roundId: string;
  userId: string | null;
  displayName: string;
  playingHandicap: number | null;
}

export interface HoleScore {
  id: string;
  roundPlayerId: string;
  holeId: string;
  strokes: number | null;
  putts: number | null;
}

export type GolfClubCategory = "driver" | "wood" | "hybrid" | "iron" | "wedge" | "putter";

export interface GolfClub {
  id: string;
  userId: string;
  name: string;
  category: GolfClubCategory;
  carryDistanceMeters: number | null;
  carryDistanceYards: number | null;
}

export interface ShotLog {
  id: string;
  roundPlayerId: string;
  holeId: string;
  clubId: string | null;
  distanceMeters: number | null;
  distanceYards: number | null;
  result: string | null;
}

export interface HandicapRecord {
  id: string;
  userId: string;
  handicapIndex: number;
  effectiveAt: string;
  source: "manual" | "calculated";
}

export type FutureGolfSchema = {
  courses: GolfCourse;
  courseTees: CourseTee;
  courseHoles: CourseHole;
  rounds: GolfRound;
  roundPlayers: RoundPlayer;
  holeScores: HoleScore;
  golfClubs: GolfClub;
  shotLogs: ShotLog;
  handicapRecords: HandicapRecord;
};