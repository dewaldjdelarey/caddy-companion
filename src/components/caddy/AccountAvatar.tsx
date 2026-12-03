import { useEffect, useState } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getProfilePhotoUrl } from "@/lib/profile-photos";

export function AccountAvatar({ name, path, className }: { name: string; path: string | null; className?: string }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    let live = true;
    if (!path) {
      setUrl(undefined);
      return () => { live = false; };
    }
    void getProfilePhotoUrl(path).then((value) => {
      if (live) setUrl(value);
    }).catch(() => {
      if (live) setUrl(undefined);
    });
    return () => { live = false; };
  }, [path]);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase() || "G";
  return (
    <Avatar className={className}>
      <AvatarImage src={url} alt={name ? `${name} profile picture` : "Profile picture"} />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
