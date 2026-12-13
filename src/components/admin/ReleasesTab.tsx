"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface Release {
  id: string;
  title: string;
  releaseDate: string | null;
  isUpcoming: boolean;
  isFeatured: boolean;
  type: string;
}

export function ReleasesTab() {
  const [releases, setReleases] = useState<Release[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    fetchReleases();
  }, []);

  const fetchReleases = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/releases");
      const data = await response.json();
      setReleases(data.releases || []);
    } catch (error) {
      console.error("Failed to fetch releases:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="text-center py-12 text-ash">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl">Releases</h2>
        <Button variant="primary" disabled>
          Add release
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-smoke">
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Title
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Type
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Release Date
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Flags
              </th>
              <th className="text-right py-3 px-4 font-mono text-xs uppercase text-ash">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {releases.map((release) => (
              <tr key={release.id} className="border-b border-smoke hover:bg-night/50">
                <td className="py-3 px-4">{release.title}</td>
                <td className="py-3 px-4 text-sm text-ash">{release.type}</td>
                <td className="py-3 px-4 text-sm">
                  {release.releaseDate || "TBA"}
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    {release.isUpcoming && (
                      <span className="text-xs bg-ember/20 text-ember px-2 py-1 font-mono">
                        UPCOMING
                      </span>
                    )}
                    {release.isFeatured && (
                      <span className="text-xs bg-gold/20 text-gold px-2 py-1 font-mono">
                        FEATURED
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 text-right">
                  <Button variant="ghost" disabled>
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-ash mt-4">
        Full CRUD for releases can be built if needed. Currently displays read-only list.
      </p>
    </div>
  );
}
