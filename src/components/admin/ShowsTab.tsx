"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

interface Show {
  id: string;
  startsAt: Date;
  venue: string;
  city: string;
  country: string;
  status: string;
  isPublished: boolean;
}

export function ShowsTab() {
  const [shows, setShows] = useState<Show[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchShows();
  }, []);

  const fetchShows = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/shows");
      const data = await response.json();
      setShows(data.shows || []);
    } catch (error) {
      console.error("Failed to fetch shows:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePublish = async (id: string, currentState: boolean) => {
    try {
      await fetch(`/api/admin/shows/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !currentState }),
      });
      fetchShows();
    } catch (error) {
      alert("Failed to toggle publish status");
    }
  };

  if (isLoading) {
    return <div className="text-center py-12 text-ash">Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-serif text-2xl">Shows</h2>
        <Button variant="primary" disabled>
          Add show
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-smoke">
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Date
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Venue
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                City
              </th>
              <th className="text-left py-3 px-4 font-mono text-xs uppercase text-ash">
                Status
              </th>
              <th className="text-right py-3 px-4 font-mono text-xs uppercase text-ash">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {shows.map((show) => (
              <tr key={show.id} className="border-b border-smoke hover:bg-night/50">
                <td className="py-3 px-4">
                  {new Date(show.startsAt).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">{show.venue}</td>
                <td className="py-3 px-4">
                  {show.city}, {show.country}
                </td>
                <td className="py-3 px-4">
                  <span className="text-xs font-mono text-ash uppercase">
                    {show.status}
                  </span>
                  {show.isPublished ? (
                    <span className="ml-2 text-xs bg-green-500/20 text-green-400 px-2 py-1 font-mono">
                      LIVE
                    </span>
                  ) : (
                    <span className="ml-2 text-xs bg-ash/20 text-ash px-2 py-1 font-mono">
                      DRAFT
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => togglePublish(show.id, show.isPublished)}
                    >
                      {show.isPublished ? "Unpublish" : "Publish"}
                    </Button>
                    <Button variant="ghost" disabled>
                      Edit
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-ash mt-4">
        Shows can be published/unpublished. Full CRUD can be built if needed.
      </p>
    </div>
  );
}
