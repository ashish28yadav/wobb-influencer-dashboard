import { BadgeCheck } from "lucide-react";

interface VerifiedBadgeProps {
  verified: boolean;
}

export function VerifiedBadge({ verified }: VerifiedBadgeProps) {
  if (!verified) return null;

  return (
    <BadgeCheck
      size={18}
      className="text-[var(--verified)] fill-[var(--verified)]/15 shrink-0"
      strokeWidth={2.5}
    />
  );
}