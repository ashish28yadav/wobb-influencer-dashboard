import type { Platform } from "@/types";
import { Search } from "lucide-react";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
}: PlatformFilterProps) {
  return (
    <div>
      {/* Folder tabs */}
      <div className="flex gap-1 px-2">
        {PLATFORMS.map((platform) => {
          const active = selected === platform;
          return (
            <button
              key={platform}
              onClick={() => onChange(platform)}
              className={`font-mono text-xs uppercase tracking-wide px-4 py-2.5 rounded-t-lg border border-b-0 transition ${
                active
                  ? "bg-[var(--card)] text-[var(--ink)] border-[var(--board-line)] translate-y-px z-10"
                  : "bg-[var(--board-2)] text-[var(--ink-soft)] border-transparent hover:text-[var(--ink-invert)]"
              }`}
            >
              {getPlatformLabel(platform)}
            </button>
          );
        })}
      </div>

      {/* Folder body */}
      <div className="bg-[var(--card)] rounded-b-2xl rounded-tr-2xl border border-[var(--board-line)] p-5">
        <div className="relative">
          <Search
            className="absolute left-4 top-3.5 text-[var(--ink-soft)]"
            size={18}
          />
          <input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search creators by name or handle..."
            className="w-full bg-[var(--card-muted)] border border-transparent rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-[var(--ember)] focus:bg-white transition"
          />
        </div>
      </div>
    </div>
  );
}