import { ClipboardList, X } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";

function formatFollowers(count: number) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + "M";
  if (count >= 1000) return (count / 1000).toFixed(0) + "K";
  return String(count);
}

export function SelectedProfilesSidebar() {
  const selectedProfiles = useSelectedProfilesStore(
    (state) => state.selectedProfiles
  );

  const removeProfile = useSelectedProfilesStore(
    (state) => state.removeProfile
  );

  const clearProfiles = useSelectedProfilesStore(
    (state) => state.clearProfiles
  );

  const handleRemove = (id: string, name: string) => {
    removeProfile(id);
    toast.success(`${name} removed`);
  };

  const handleClear = () => {
    clearProfiles();
    toast.success("Selection cleared");
  };

  return (
    <aside className="sticky top-24 bg-[var(--card)] rounded-2xl border border-[var(--board-line)] overflow-hidden">
      <div className="bg-[var(--ink)] px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-white">
          <ClipboardList size={18} />
          <h2 className="font-display text-sm uppercase tracking-wide">
            Roster ({selectedProfiles.length})
          </h2>
        </div>

        {selectedProfiles.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs font-mono uppercase text-white/60 hover:text-[var(--ember)]"
          >
            Clear
          </button>
        )}
      </div>

      {selectedProfiles.length === 0 && (
        <div className="text-center py-10 px-5">
          <p className="text-sm text-[var(--ink-soft)]">
            No creators on the roster yet.
          </p>
          <p className="text-xs text-[var(--ink-soft)] mt-2">
            Tap "Add to shortlist" on any card.
          </p>
        </div>
      )}

      <div className="divide-y divide-dashed divide-[var(--board-line)]">
        {selectedProfiles.map((profile) => (
          <motion.div
            key={profile.user_id}
            layout
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 px-5 py-3 hover:bg-[var(--card-muted)]"
          >
            <img
              src={profile.picture}
              alt={profile.fullname}
              className="w-10 h-10 rounded-full object-cover"
            />

            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm truncate">
                {profile.fullname}
              </h4>
              <p className="text-xs text-[var(--ink-soft)] font-mono">
                {formatFollowers(profile.followers)} followers
              </p>
            </div>

            <button
              onClick={() => handleRemove(profile.user_id, profile.fullname)}
              className="text-[var(--ink-soft)] hover:text-[var(--ember)]"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </aside>
  );
}