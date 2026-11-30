import { supabase } from "@/integrations/supabase/client";

const MAX_PROFILE_PHOTO_BYTES = 5 * 1024 * 1024;
const PHOTO_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function uploadProfilePhoto(userId: string, file: File): Promise<string> {
  if (file.size > MAX_PROFILE_PHOTO_BYTES) {
    throw new Error("Choose a photo smaller than 5 MB.");
  }

  const extension = PHOTO_EXTENSIONS[file.type];
  if (!extension) {
    throw new Error("Use a JPEG, PNG, or WebP photo.");
  }

  const path = `${userId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("profile-photos").upload(path, file, {
    cacheControl: "3600",
    contentType: file.type,
    upsert: false,
  });

  if (error) throw new Error("We couldn't upload that photo. Please try again.");
  return path;
}

export async function getProfilePhotoUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage.from("profile-photos").createSignedUrl(path, 3600);
  if (error || !data?.signedUrl) throw new Error("This profile photo is temporarily unavailable.");
  return data.signedUrl;
}

export async function removeProfilePhoto(path: string): Promise<void> {
  const { error } = await supabase.storage.from("profile-photos").remove([path]);
  if (error) throw new Error("We couldn't remove the previous photo.");
}