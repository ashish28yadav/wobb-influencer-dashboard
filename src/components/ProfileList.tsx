import { Compass } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { ProfileCard } from "@/components/ProfileCard";

interface ProfileListProps {
  profiles: UserProfileSummary[];
  platform: Platform;
  searchQuery: string;
  onProfileClick?: (username: string) => void;
}

export function ProfileList({
  profiles,
  platform,
  searchQuery,
  onProfileClick,
}: ProfileListProps) {
  if (profiles.length === 0) {
    return (
      <div className="text-center py-20 border border-dashed border-[var(--board-line)] rounded-2xl bg-[var(--board-2)]">
        <Compass size={40} className="mx-auto text-[var(--ink-soft)] mb-3" />
        <p className="text-[var(--ink-invert)] font-display">
          No creators on the board
        </p>
        <p className="text-sm text-[var(--ink-soft)] mt-1">
          Try a different search term or switch platforms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 pt-2">
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.user_id}
          profile={profile}
          platform={platform}
          searchQuery={searchQuery}
          onProfileClick={onProfileClick}
        />
      ))}
    </div>
  );
}