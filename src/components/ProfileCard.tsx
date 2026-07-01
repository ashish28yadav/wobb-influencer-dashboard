import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Check, Pin, Plus } from "lucide-react";
import { toast } from "sonner";

import type { Platform, UserProfileSummary } from "@/types";
import { VerifiedBadge } from "./VerifiedBadge";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  searchQuery: string;
  onProfileClick?: (username: string) => void;
}

const PLATFORM_COLOR: Record<string, string> = {
  instagram: "#ff5a36",
  youtube: "#ff3b30",
  tiktok: "#0f0f14",
  twitter: "#2f6fed",
  x: "#2f6fed",
  facebook: "#2f6fed",
};

function formatFollowers(count: number) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + "M";
  if (count >= 1000) return (count / 1000).toFixed(0) + "K";
  return String(count);
}

// deterministic tilt so cards don't jump around on re-render
function tiltFor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  return (Math.abs(hash) % 5) - 2; // -2deg to 2deg
}

export function ProfileCard({
  profile,
  platform,
  searchQuery,
  onProfileClick,
}: ProfileCardProps) {
  const navigate = useNavigate();

  const addProfile = useSelectedProfilesStore((state) => state.addProfile);

  const isSelected = useSelectedProfilesStore((state) =>
    state.isSelected(profile.user_id)
  );

  const pinColor = PLATFORM_COLOR[platform] ?? "var(--ember)";

  // some YouTube entries have no `username`, only `handle` / `custom_name`.
  // fall back through the available identifiers so nothing crashes on render.
  const displayHandle =
    (profile as any).username ??
    (profile as any).handle ??
    (profile as any).custom_name ??
    profile.user_id;

  // user_id is always present, username isn't — safe to hash unconditionally
  const tilt = tiltFor(profile.user_id);

  const handleClick = () => {
    onProfileClick?.(displayHandle);
    navigate(`/profile/${displayHandle}?platform=${platform}`);
  };

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (isSelected) {
      toast.info("Already added");
      return;
    }

    addProfile(profile);
    toast.success(`${profile.fullname} added`);
  };

  return (
    <motion.div
      style={{ rotate: `${tilt}deg` }}
      whileHover={{ y: -6, rotate: 0 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      data-search={searchQuery}
      className="pin-card relative bg-[var(--card)] rounded-xl shadow-sm hover:shadow-2xl cursor-pointer border border-[var(--board-line)] p-5 pt-7"
    >
      <Pin
        size={16}
        className="absolute -top-2 left-1/2 -translate-x-1/2 text-[var(--ink-soft)] rotate-45"
        fill="currentColor"
      />

      {/* stat stamp */}
      <div
        className="stamp absolute top-4 right-4 text-[10px] px-2 py-1 rounded border uppercase"
        style={{ borderColor: pinColor, color: pinColor }}
      >
        {formatFollowers(profile.followers)}
      </div>

      <div className="flex gap-4 items-center pr-2">
        <img
          src={profile.picture}
          alt={profile.fullname}
          className="w-16 h-16 rounded-full object-cover border-2"
          style={{ borderColor: pinColor }}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h3 className="font-display font-semibold text-base text-[var(--ink)] truncate">
              {profile.fullname}
            </h3>
            <VerifiedBadge verified={profile.is_verified} />
          </div>

          <p className="text-[var(--ink-soft)] text-sm truncate">
            @{displayHandle}
          </p>
        </div>
      </div>

      <button
        onClick={handleAdd}
        className={`mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wide transition ${
          isSelected
            ? "bg-[var(--success)]/10 text-[var(--success)]"
            : "bg-[var(--ink)] text-white hover:bg-[var(--ember)]"
        }`}
      >
        {isSelected ? (
          <>
            <Check size={14} /> On roster
          </>
        ) : (
          <>
            <Plus size={14} /> Add to shortlist
          </>
        )}
      </button>
    </motion.div>
  );
}