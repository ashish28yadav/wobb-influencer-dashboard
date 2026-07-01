import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Check, Plus } from "lucide-react";
import { toast } from "sonner";

import { Layout } from "@/components/Layout";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";

import type { FullUserProfile, ProfileDetailResponse } from "@/types";
import { loadProfileByUsername } from "@/utils/profileLoader";

function formatFollowers(count: number) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + "M";
  if (count >= 1000) return (count / 1000).toFixed(0) + "K";
  return String(count);
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = searchParams.get("platform") || "instagram";

  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const addProfile = useSelectedProfilesStore((state) => state.addProfile);

  const isSelected = useSelectedProfilesStore((state) =>
    profileData ? state.isSelected(profileData.data.user_profile.user_id) : false
  );

  useEffect(() => {
    if (!username) return;
    loadProfileByUsername(username).then((data) => {
      setProfileData(data);
      setLoading(false);
    });
  }, [username]);

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-24 text-[var(--ink-soft)] font-mono text-sm uppercase animate-pulse">
          Pulling file...
        </div>
      </Layout>
    );
  }

  if (!profileData) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-[var(--ember)] mb-4 font-display">
            No file found for this profile.
          </p>
          <Link to="/" className="text-[var(--ink-invert)] underline font-mono text-sm">
            Back to board
          </Link>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;

  // some YouTube entries have no `username`, only `handle` / `custom_name`
  const displayHandle =
    (user as any).username ??
    (user as any).handle ??
    (user as any).custom_name ??
    user.user_id;

  const handleAdd = () => {
    if (isSelected) {
      toast.info("Already added");
      return;
    }
    addProfile(user);
    toast.success(`${user.fullname} added`);
  };

  const stats: { label: string; value: string | number }[] = [
    { label: "Followers", value: formatFollowers(user.followers) },
    { label: "Posts", value: user.posts_count ?? "N/A" },
    {
      label: "Engagement",
      value: user.engagement_rate ? `${(user.engagement_rate * 100).toFixed(2)}%` : "N/A",
    },
    { label: "Avg. Likes", value: user.avg_likes ? formatFollowers(user.avg_likes) : "N/A" },
    { label: "Comments", value: user.avg_comments ?? "N/A" },
    { label: "Views", value: user.avg_views ? formatFollowers(user.avg_views) : "N/A" },
  ];

  return (
    <Layout>
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-[var(--ink-invert)] mb-8 font-mono text-xs uppercase tracking-wide hover:text-[var(--ember)]"
      >
        <ArrowLeft size={16} />
        Back to board
      </Link>

      <div className="bg-[var(--card)] rounded-2xl border border-[var(--board-line)] overflow-hidden">
        <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 border-b border-dashed border-[var(--board-line)]">
          <img
            src={user.picture}
            alt={user.fullname}
            className="w-36 h-36 rounded-full border-4 border-[var(--ember)] object-cover"
          />

          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-display text-3xl md:text-4xl text-[var(--ink)]">
                {user.fullname}
              </h1>
              <VerifiedBadge verified={user.is_verified} />
              <span className="stamp text-[10px] border border-[var(--ember)] text-[var(--ember)] rounded px-2 py-1 uppercase">
                {platform}
              </span>
            </div>

            <p className="text-[var(--ink-soft)] mt-1 font-mono text-sm">
              @{displayHandle}
            </p>

            {user.description && (
              <p className="text-sm text-[var(--ink)] bg-[var(--card-muted)] rounded-lg p-4 mt-5 leading-relaxed">
                {user.description}
              </p>
            )}

            <button
              onClick={handleAdd}
              className={`mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono text-xs uppercase tracking-wide transition ${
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
          </div>
        </div>

        {/* spec sheet stat readout */}
        <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-y divide-[var(--board-line)]">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6">
              <p className="text-[10px] uppercase tracking-wide text-[var(--ink-soft)] font-mono">
                {stat.label}
              </p>
              <p className="font-mono text-2xl text-[var(--ink)] mt-2">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}