import { useState } from "react";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SelectedProfilesSidebar } from "@/components/sidebar/SelectedProfilesSidebar";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";

export function SearchPage() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [searchQuery, setSearchQuery] = useState("");

  const allProfiles = extractProfiles(platform);
  const filtered = filterProfiles(allProfiles, searchQuery);

  const handleProfileClick = (username: string) => {
    console.log("Clicked profile:", username);
  };

  return (
    <Layout>
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <PlatformFilter
            selected={platform}
            onChange={(p) => {
              setPlatform(p);
              setSearchQuery("");
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <p className="text-sm text-[var(--ink-soft)] font-mono mt-5 mb-4">
            {filtered.length} of {allProfiles.length} creators on file
          </p>

          <ProfileList
            profiles={filtered}
            platform={platform}
            searchQuery={searchQuery}
            onProfileClick={handleProfileClick}
          />
        </div>

        <div className="lg:col-span-1">
          <SelectedProfilesSidebar />
        </div>
      </div>
    </Layout>
  );
}